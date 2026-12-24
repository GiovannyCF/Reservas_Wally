// Coordenadas del complejo en planta. La misma proyección sitúa las etiquetas HTML.
export const centros = [
  [-190, -124],
  [190, -124],
  [-190, 124],
  [190, 124],
]
export const proyectar = (x, y, z = 0) => [480 + x - 0.23 * y, 350 + 0.145 * x + 0.8 * y - 0.85 * z]
const escala = 2
function lienzo() {
  const el = document.createElement('canvas')
  el.width = 960 * escala
  el.height = 650 * escala
  const c = el.getContext('2d')
  c.scale(escala, escala)
  return c
}

function utiles(c) {
  function trazo(puntos, color, grosor, cerrar) {
    c.beginPath()
    puntos.forEach(([x, y, z], i) => c[i ? 'lineTo' : 'moveTo'](...proyectar(x, y, z)))
    if (cerrar) c.closePath()
    if (grosor) {
      c.lineWidth = grosor
      c.strokeStyle = color
      c.stroke()
    } else {
      c.fillStyle = color
      c.fill()
    }
  }
  function piso(x, y, w, d, color, z = 0, linea) {
    trazo(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ],
      color,
      linea,
      true,
    )
  }
  function caja(x, y, w, d, h, base, frente, lado, z = 0) {
    trazo(
      [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ],
      frente,
    )
    trazo(
      [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x + w, y, z + h],
      ],
      lado,
    )
    piso(x, y, w, d, base, z + h)
  }
  function luz(x, y, z, r, color) {
    const [a, b] = proyectar(x, y, z)
    const g = c.createRadialGradient(a, b, 0, a, b, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'transparent')
    c.fillStyle = g
    c.fillRect(a - r, b - r, 2 * r, 2 * r)
  }
  return { trazo, piso, caja, luz }
}
function entorno(c) {
  const { trazo, piso, caja, luz } = utiles(c)
  let seed = 49
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  c.fillStyle = '#0c2025'
  c.fillRect(0, 0, 960, 650)
  // Senderos y juntas
  for (let i = -20; i < 20; i++)
    for (let j = -16; j < 16; j++) {
      const x = i * 24,
        y = j * 24
      if ((Math.abs(x) < 420 && Math.abs(y) < 294) || Math.abs(x) < 42 || Math.abs(y) < 42) {
        piso(x, y, 23.6, 23.6, ['#28343d', '#2b3741', '#2a3640', '#25333e'][Math.floor(rand() * 4)])
      }
    }
  for (const [x, y] of centros) {
    piso(x - 162, y - 90, 338, 207, '#080f18aa')
    piso(x - 167, y - 99, 334, 198, '#4c5961')
    piso(x - 165, y - 97, 330, 194, '#0c151e')
    for (let i = -1; i <= 1; i += 2) {
      const a = x + i * 109 - 22,
        b = y + 106
      piso(a + 4, b + 4, 51, 12, '#111a24')
      for (let k = 0; k < 3; k++) caja(a, b + k * 4, 44, 3, 6, '#a07750', '#503729', '#3e2625')
      for (const t of [4, 38])
        trazo(
          [
            [a + t, b, 6],
            [a + t, b + 12, 6],
          ],
          '#263039',
          2,
        )
    }
  }
  function arbol(x, y, tam) {
    const [a, b] = proyectar(x, y)
    c.fillStyle = '#041015a8'
    c.beginPath()
    c.ellipse(a + 9, b + 9, tam * 1.15, tam * 0.85, 0, 0, 7)
    c.fill()
    const h = 154 + rand() * 24
    for (let i = 0; i < 155; i++) {
      const ang = i * 2.4,
        r = tam * Math.sqrt(1 - i / 155),
        dx = Math.cos(ang) * r,
        dy = Math.sin(ang) * r * 0.8
      c.fillStyle = 'hsl(' + h + ' 39% ' + (8 + rand() * 10 + i / 19 - (dx + dy) * 0.14) + '%)'
      c.beginPath()
      c.ellipse(a + dx, b + dy - 12, 2 + rand() * tam * 0.21, 2 + rand() * tam * 0.14, ang, 0, 7)
      c.fill()
    }
  }
  for (let i = 0; i < 180; i++) {
    const x = rand() * 1200 - 600,
      y = rand() * 1040 - 520
    if ((Math.abs(y) > 322 || Math.abs(x) > 443) && Math.abs(y) > 40 && Math.abs(x) > 50)
      arbol(x, y, 18 + rand() * 46)
  }
  for (const signo of [-1, 1]) {
    for (let i = -5; i <= 5; i++)
      if (i) {
        arbol(i * 79, signo * 319, 28 + rand() * 14)
        if (Math.abs(i) <= 4) arbol(signo * 435, i * 68, 23 + rand() * 12)
      }
    for (const y of [-247, -44, 44, 247])
      for (const x of [-381, -19, 19, 381]) {
        if (x * signo < 0) continue
        caja(x, y, 5, 5, 10, '#ffeda9', '#1a2225', '#0b1014')
        luz(x + 2, y + 2, 10, 22, '#ffca6977')
      }
  }
  for (const x of [-380, 380])
    for (const y of [-146, 146]) {
      caja(x - 9, y - 57, 18, 114, 7, '#1b252d', '#0c141b', '#131e27')
      for (let j = -4; j <= 4; j++) arbol(x, y + j * 12 + 15, 9)
    }
  for (let i = 0; i < 75000; i++) {
    c.fillStyle = rand() > 0.5 ? '#e5feff0b' : '#02050b15'
    c.fillRect(rand() * 960, rand() * 650, 1, 1)
  }
}
function cancha(c, x, y, encendida, seleccionada) {
  c.save()
  c.translate(x - 0.23 * y, 0.145 * x + 0.8 * y)
  const { trazo, piso, caja, luz } = utiles(c)
  const borde = seleccionada ? '#bdff4b' : encendida ? '#91cee8' : '#648498'
  const linea = encendida ? '#f8ffff' : '#819ba9'
  const marco = encendida ? '#234961' : '#132a39'
  const grad = c.createLinearGradient(365, 250, 510, 480)
  grad.addColorStop(0, encendida ? '#2289b9' : '#15405a')
  grad.addColorStop(0.6, encendida ? '#189bd4' : '#194561')
  grad.addColorStop(1, encendida ? '#0c6795' : '#123553')
  if (seleccionada) {
    c.shadowBlur = 22
    c.shadowColor = '#bcff42'
    piso(-164, -96, 328, 192, '#bdfb49', 0, 4)
    c.shadowBlur = 0
  }
  caja(-160, -92, 320, 184, 5, encendida ? '#229d9d' : '#1a5054', '#0a1d2b', '#112d40')
  piso(-142, -77, 284, 154, grad, 5)
  for (let i = -7; i < 7; i += 2) piso(i * 20, -76, 20, 152, '#ffffff06', 5)
  piso(-142, -77, 284, 154, linea, 5, 2.1)
  for (const t of [-48, 0, 48])
    trazo(
      [
        [t, -77, 5],
        [t, 77, 5],
      ],
      linea,
      1.7,
    )
  for (const i of [-1, 1]) {
    trazo(
      [
        [i * 142, -9, 5],
        [i * 142, 9, 5],
      ],
      linea,
      3,
    )
    if (encendida) for (const j of [-1, 1]) luz(i * 108, j * 56, 5, 104, '#83eeff7a')
  }
  // Vidrios, marcos y perfiles perimetrales.
  function vidrio(x1, y1, x2, y2, n, frontal = false) {
    const dx = (x2 - x1) / n,
      dy = (y2 - y1) / n
    for (let i = 0; i < n; i++) {
      const a = x1 + dx * i,
        b = y1 + dy * i
      trazo(
        [
          [a, b, 5],
          [a + dx, b + dy, 5],
          [a + dx, b + dy, 62],
          [a, b, 62],
        ],
        frontal ? '#7ccdeb21' : encendida ? '#27647fa6' : '#182d40ce',
      )
      trazo(
        [
          [a + dx * 0.08, b + dy * 0.08, 58],
          [a + dx * 0.45, b + dy * 0.45, 58],
          [a + dx * 0.73, b + dy * 0.73, 10],
          [a + dx * 0.63, b + dy * 0.63, 10],
        ],
        '#bfefff0e',
      )
      trazo(
        [
          [a, b, 5],
          [a, b, 63],
        ],
        marco,
        3.4,
      )
      trazo(
        [
          [a, b, 6],
          [a, b, 63],
        ],
        borde,
        0.8,
      )
    }
    trazo(
      [
        [x2, y2, 5],
        [x2, y2, 62],
      ],
      marco,
      4,
    )
    for (const z of [5, 45, 62]) {
      trazo(
        [
          [x1, y1, z],
          [x2, y2, z],
        ],
        marco,
        z === 45 ? 1.6 : 4,
      )
      trazo(
        [
          [x1, y1, z + 1],
          [x2, y2, z + 1],
        ],
        z === 62 ? borde : '#88bbd989',
        z === 62 && seleccionada ? 2.6 : 0.85,
      )
    }
  }
  vidrio(-160, -92, 160, -92, 8)
  vidrio(-160, -92, -160, 92, 5)
  // Red de Wally, postes y sombra sobre el piso
  trazo(
    [
      [0, -80, 5],
      [11, -76, 5],
      [11, 84, 5],
      [0, 80, 5],
    ],
    '#02112142',
  )
  trazo(
    [
      [0, -80, 27],
      [0, 80, 27],
      [0, 80, 47],
      [0, -80, 47],
    ],
    '#0a1c2a8c',
  )
  for (let j = -80; j <= 80; j += 4)
    trazo(
      [
        [0, j, 27],
        [0, j, 47],
      ],
      '#051724',
      0.85,
    )
  for (let k = 27; k <= 47; k += 4)
    trazo(
      [
        [0, -80, k],
        [0, 80, k],
      ],
      '#091b28',
      0.9,
    )
  trazo(
    [
      [0, -80, 47],
      [0, 0, 45],
      [0, 80, 47],
    ],
    '#eefbff',
    2.8,
  )
  for (const t of [-80, 80]) caja(-2, t, 5, 4, 47, '#ebffff', '#c8dfed', '#46627a', 5)
  vidrio(160, -92, 160, 92, 5, true)
  vidrio(-160, 92, 160, 92, 8, true)
  for (const a of [-115, 115])
    for (const b of [-93, 93]) {
      caja(a - 2, b, 4, 4, 88, '#c4dee4', '#304553', '#0b1922')
      caja(a - 12, b - 2, 24, 6, 8, '#6c8995', '#1a2730', '#0b1922', 83)
      for (let k = 0; k < 4; k++)
        caja(
          a - 10 + k * 5.4,
          b + 4,
          4.5,
          1,
          4,
          encendida ? '#fff' : '#8095a0',
          encendida ? 'white' : '#5c7887',
          '#0b1922',
          85,
        )
      if (encendida) {
        c.globalCompositeOperation = 'screen'
        luz(a, b, 86, 62, '#66caffc9')
        luz(a, b, 86, 20, '#e0ffff')
        trazo(
          [
            [a - 10, b, 85],
            [a + 10, b, 85],
            [a + 44, b * 0.48, 5],
            [a - 44, b * 0.48, 5],
          ],
          '#c2ffff18',
        )
        c.globalCompositeOperation = 'source-over'
      }
    }
  c.restore()
}
// La base se pinta una sola vez. Los cambios de turno funden los dos estados.
let base
export function pintar(canvas, ocupadas, seleccionada) {
  if (!base) {
    base = lienzo()
    entorno(base)
  }
  canvas.width = base.canvas.width
  canvas.height = base.canvas.height
  const c = canvas.getContext('2d')
  c.drawImage(base.canvas, 0, 0)
  c.scale(escala, escala)
  centros.forEach(([x, y], i) => cancha(c, x, y, ocupadas.includes(i + 1), seleccionada === i + 1))
  const sombra = c.createRadialGradient(480, 325, 310, 480, 325, 550)
  sombra.addColorStop(0, 'transparent')
  sombra.addColorStop(1, '#040c18a8')
  c.fillStyle = sombra
  c.fillRect(0, 0, 960, 650)
}
