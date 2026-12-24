import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Agrupa las piezas fijas en una sola geometría con color por vértice.
export function bloques() {
  const partes = []
  function pieza(geo, x, y, z, color, ang = 0) {
    geo.rotateY(ang)
    geo.translate(x, y, z)
    const rgb = new T.Color(color).toArray()
    const colores = new Float32Array(geo.attributes.position.count * 3)
    for (let i = 0; i < colores.length; i += 3) colores.set(rgb, i)
    geo.setAttribute('color', new T.BufferAttribute(colores, 3))
    partes.push(geo)
  }
  function caja(x, y, z, w, h, d, color, ang) {
    pieza(new T.BoxGeometry(w, h, d), x, y, z, color, ang)
  }
  function unir() {
    const geo = mergeGeometries(partes)
    partes.forEach((p) => p.dispose())
    return geo
  }
  return { caja, pieza, unir }
}

function textura(ancho, alto, pintar) {
  const el = document.createElement('canvas')
  el.width = ancho
  el.height = alto
  pintar(el.getContext('2d'), ancho, alto)
  const t = new T.CanvasTexture(el)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
export function malla() {
  const t = textura(32, 32, (c) => {
    c.strokeStyle = '#fff'
    c.lineWidth = 2
    c.strokeRect(0, 0, 32, 32)
  })
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.repeat.set(40, 10)
  return t
}
export function resplandor() {
  return textura(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [n, color] of [
      [0, 'white'],
      [0.08, '#ffffffdd'],
      [0.29, '#d7edff62'],
      [1, '#a3cdff00'],
    ])
      g.addColorStop(n, color)
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
}
export function haz() {
  return textura(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#fffcd685')
    g.addColorStop(0.45, '#e5ffff38')
    g.addColorStop(1, '#e5ffff00')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
}
export function superficie(futbol) {
  const t = textura(1024, 640, (c, w, h) => {
    let s = 37
    const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
    if (futbol) {
      for (let i = 0; i < 12; i++) {
        c.fillStyle = i % 2 ? '#40802f' : '#357629'
        c.fillRect((i * w) / 12, 0, 86, h)
      }
      for (let i = 0; i < 125000; i++) {
        c.fillStyle = rand() > 0.5 ? '#d5f37520' : '#12220c2b'
        c.fillRect(rand() * w, rand() * h, 1 + rand(), 3)
      }
    } else {
      for (let j = 0; j < h; j += 14)
        for (let i = -rand() * 200; i < w; i += 200) {
          c.fillStyle = 'hsl(33 55% ' + (59 + rand() * 17) + '%)'
          c.fillRect(i, j, 201, 14)
          c.fillStyle = '#5e31194a'
          c.fillRect(i, j, 200, 1)
          for (let k = 0; k < 20; k++) {
            c.fillStyle = '#8250211a'
            c.fillRect(i + rand() * 160, j + rand() * 14, 38, 1)
          }
        }
    }
    c.strokeStyle = '#fcfff5'
    c.lineWidth = 4
    if (futbol) {
      c.strokeRect(54, 28, 916, 584)
      c.beginPath()
      c.moveTo(512, 28)
      c.lineTo(512, 612)
      c.stroke()
      c.beginPath()
      c.ellipse(512, 320, 84, 96, 0, 0, 7)
      c.stroke()
      c.fillStyle = 'white'
      c.beginPath()
      c.arc(512, 320, 5, 0, 7)
      c.fill()
      for (let i = 0; i < 2; i++) {
        c.strokeRect(54, 151, 121, 338)
        for (let j = 0; j < 2; j++) {
          c.beginPath()
          c.arc(54, 28, 18, 0, Math.PI / 2)
          c.stroke()
          c.translate(0, h)
          c.scale(1, -1)
        }
        c.translate(w, 0)
        c.scale(-1, 1)
      }
    } else {
      c.strokeStyle = '#c3502d'
      c.lineWidth = 4
      c.strokeRect(20, 16, 984, 608)
      for (const x of [305, 512, 719]) {
        c.beginPath()
        c.moveTo(x, 16)
        c.lineTo(x, 624)
        c.stroke()
      }
    }
    const g = c.createRadialGradient(512, 320, 160, 512, 320, 615)
    g.addColorStop(0, '#15191e00')
    g.addColorStop(1, '#11162d55')
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
  })
  if (!futbol) {
    t.center.set(0.5, 0.5)
    t.rotation = Math.PI / 2
  }
  return t
}

export function estructura({ w, d, futbol }) {
  const { caja, unir } = bloques()
  const X = w / 2,
    Z = d / 2
  const metal = '#84929c'
  caja(0, -0.19, 0, w, 0.39, d, '#54616c')
  for (const k of [-1, 1]) {
    if (futbol) {
      for (let j = -5; j <= 5; j++) caja((j * X) / 5, 2, k * Z, 0.14, 4, 0.14, metal)
      for (let j = -2; j <= 2; j++) caja(k * X, 2, (j * Z) / 2, 0.14, 4, 0.14, metal)
      for (const y of [0.4, 3.95]) {
        caja(0, y, k * Z, w, 0.11, 0.11, metal)
        caja(k * X, y, 0, 0.11, 0.11, d, metal)
      }
      const x = k * w * 0.447
      for (const t of [-1, 1]) {
        caja(x, 1.25, t * 2.9, 0.23, 2.5, 0.23, '#ff8523')
        caja(x + k * 0.9, 0.11, t * 2.9, 1.8, 0.22, 0.22, '#ff8523')
        caja(x + k * 1.8, 1, t * 2.9, 0.12, 2, 0.12, '#afb6be')
      }
      caja(x, 2.5, 0, 0.24, 0.24, 6, '#ff8523')
      caja(x + k * 1.8, 2, 0, 0.12, 0.12, 6, '#ebeff3')
    } else {
      // Corte del muro frontal para ver la jugada desde la tribuna.
      const alto = k > 0 ? 0.55 : 5.2
      caja(0, alto / 2, k * Z, w, alto, 0.28, '#b0a693')
      caja(k * X, 2.6, 0, 0.28, 5.2, d, '#b0a693')
      caja(k * X, 5.25, 0, 0.42, 0.22, d, '#f2e1c0')
      caja(0, alto + 0.05, k * Z, w, 0.22, 0.42, '#f2e1c0')
      caja(k * (X - 0.38), 1.55, 0, 0.22, 3.1, 0.22, '#ffc326')
      caja(0, k * 0.58 + 2.2, 0, w - 0.5, 0.11, 0.12, '#ffd634')
    }
    for (const v of [-1, 0, 1]) {
      const x = futbol ? X * 0.75 * v : k * (X - 0.32),
        z = futbol ? k * Z : v * Z * 0.68
      const y = futbol ? 7 : 4.8
      caja(x, y / 2, z, 0.14, y, 0.14, metal)
      caja(x, y, z, futbol ? 2 : 0.6, 0.55, futbol ? 0.65 : 1.25, '#44494d')
    }
  }
  return unir()
}
export function entorno() {
  const { caja, unir } = bloques()
  // Edificio y cubierta de chapa
  caja(52.3, 2.6, 1.8, 16.25, 5.2, 44.5, '#c9b295')
  caja(52.3, 5.4, 1.8, 16.9, 0.5, 44.8, '#a13f2f')
  for (let i = 0; i < 75; i++) caja(52.3, 5.7, -20.5 + i * 0.6, 16.9, 0.1, 0.08, '#cb6952')
  caja(55, 5.85, 2, 9, 0.27, 5, '#748494')
  for (let i = 0; i < 8; i++) caja(51 + i * 1.15, 6, 2, 0.09, 0.06, 5, '#c4c1b5')
  for (let i = 0; i < 6; i++) caja(44.1, 2, -16 + i * 7, 0.3, 3.1, 3.8, '#333a41')
  for (const [x, z] of [
    [19, -19.5],
    [27, -19.5],
    [33, -19.5],
    [39, -19.5],
    [12, -7],
    [12, 1],
    [12, 9],
  ]) {
    const color = x === 12 ? '#419fd9' : '#ff721d'
    caja(x, 0.8, z, 1.6, 0.12, 1.45, color)
    caja(x, 0.4, z, 0.3, 0.8, 0.3, '#473b31')
    for (const t of [-1, 1]) {
      caja(x + t * 1.24, 0.45, z, 0.7, 0.12, 0.7, color)
      caja(x + t * 1.56, 0.74, z, 0.1, 0.7, 0.7, color)
    }
  }
  // Zona infantil y límite perimetral
  caja(11.5, 1.1, -41, 2.9, 2.2, 2.9, '#ffbd10')
  caja(11.5, 3.6, -41, 3.4, 0.4, 3.4, '#f1aa03')
  caja(11.5, 1, -36, 1.5, 1.45, 6, '#2f8c7b')
  caja(11.5, 0.45, -31.5, 1.45, 0.75, 4, '#e83d26')
  for (const k of [-1, 1]) {
    caja(k * 61, 0.8, 0, 0.3, 1.6, 97, '#a5a599')
    caja(0, 0.8, k * 48.6, 122, 1.6, 0.3, '#a5a599')
  }
  return unir()
}
