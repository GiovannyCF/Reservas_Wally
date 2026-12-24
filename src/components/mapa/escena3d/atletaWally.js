import * as T from 'three'

// Perfiles elípticos de la indumentaria y el cuerpo. Cada fila describe la altura,
// el semiancho, la profundidad y el desplazamiento hacia delante de una sección.
function modelo() {
  const posiciones = [],
    colores = [],
    indices = [],
    huesos = [],
    pesos = []
  const articulaciones = {}
  const color = new T.Color()
  let id = 0

  function pieza(nombre) {
    id = Object.keys(articulaciones).length
    articulaciones[nombre] = new T.Bone()
  }
  function vertice(x, y, z, tono) {
    posiciones.push(x, y, z)
    color.set(tono)
    colores.push(color.r, color.g, color.b)
    huesos.push(id, 0, 0, 0)
    pesos.push(1, 0, 0, 0)
  }
  function perfil(tono, filas, lados = 12, centroX = 0) {
    const inicio = posiciones.length / 3
    filas.forEach(([y, rx, rz, z = 0], fila) => {
      for (let i = 0; i < lados; i++) {
        const a = (2 * Math.PI * i) / lados
        vertice(
          centroX + rx * Math.sin(a),
          y,
          z + rz * Math.cos(a),
          typeof tono === 'function' ? tono(a, y) : tono,
        )
        if (!fila) continue
        const base = inicio + (fila - 1) * lados
        const p = base + i,
          q = base + ((i + 1) % lados)
        indices.push(p, q, p + lados, q, q + lados, p + lados)
      }
    })
  }
  function dorsal(numero, tono, lado) {
    const segmentos = [
      [0, 0.46, 0.15, 0.045],
      [0.055, 0.415, 0.04, 0.1],
      [0.055, 0.315, 0.04, 0.1],
      [0, 0.27, 0.15, 0.045],
      [-0.055, 0.315, 0.04, 0.1],
      [-0.055, 0.415, 0.04, 0.1],
      [0, 0.365, 0.15, 0.045],
    ]
    const digitos = { 2: '01643', 3: '01623', 5: '05623', 7: '012' }
    for (const n of digitos[numero]) {
      const [x, y, w, h] = segmentos[n]
      const inicio = posiciones.length / 3
      for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        vertice(lado * (x + (sx * w) / 2), y + (sy * h) / 2, lado * 0.169, tono)
      }
      indices.push(inicio, inicio + 1, inicio + 2, inicio, inicio + 2, inicio + 3)
    }
  }
  function finalizar(material) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(posiciones, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(colores, 3))
    geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(huesos, 4))
    geo.setAttribute('skinWeight', new T.Float32BufferAttribute(pesos, 4))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const cuerpo = new T.SkinnedMesh(geo, material)
    const esqueleto = new T.Skeleton(Object.values(articulaciones))
    cuerpo.add(...esqueleto.bones)
    cuerpo.bind(esqueleto)
    cuerpo.frustumCulled = false
    return { cuerpo, articulaciones }
  }
  return { pieza, perfil, dorsal, finalizar }
}

export function crearAtleta(i, material) {
  const { pieza, perfil, dorsal, finalizar } = modelo()
  const naranja = i < 4
  const piel = [
    '#ac5f39',
    '#f2ae7d',
    '#da8252',
    '#875032',
    '#c8794c',
    '#9e5734',
    '#f1b181',
    '#ca7853',
  ][i]
  const pelo = ['#231814', '#52321c', '#241c19', '#121115'][i % 4]
  const blanco = '#f7faff',
    oscuro = '#141827'
  const camiseta = naranja ? '#ff600b' : blanco
  const pantalon = naranja ? oscuro : '#1542c2'
  const ribete = naranja ? '#ffb21f' : '#2356ee'
  const numero = [7, 3, 5, 2][i % 4]
  const costado = (a) => (Math.abs(Math.sin(a)) > 0.95 ? pantalon : camiseta)
  pieza('torso')
  perfil(pantalon, [
    [-0.16, 0.16, 0.11],
    [-0.09, 0.218, 0.147],
    [0.045, 0.215, 0.149],
    [0.06, 0, 0],
  ])
  perfil(
    costado,
    [
      [0, 0.22, 0.155],
      [0.08, 0.211, 0.144],
      [0.16, 0.195, 0.135],
      [0.37, 0.246, 0.16],
      [0.49, 0.262, 0.158],
      [0.548, 0.237, 0.129],
      [0.598, 0.095, 0.097],
    ],
    16,
  )
  perfil(ribete, [
    [0.015, 0.221, 0.157],
    [0.049, 0.22, 0.155],
  ])
  perfil(pantalon, [
    [0.56, 0.192, 0.127],
    [0.59, 0.123, 0.109],
    [0.605, 0.091, 0.09],
  ])
  perfil(piel, [
    [0.596, 0.088, 0.089],
    [0.719, 0.082, 0.084],
  ])
  dorsal(numero, pantalon, -1)
  dorsal(numero, pantalon, 1)

  pieza('cabeza')
  for (const s of [-1, 1]) {
    perfil(
      piel,
      [
        [-0.068, 0, 0],
        [-0.03, 0.026, 0.03],
        [0.02, 0, 0],
      ],
      8,
      s * 0.13,
    )
    perfil(
      oscuro,
      [
        [-0.038, 0, 0, 0.14],
        [-0.02, 0.014, 0.012, 0.14],
        [-0.002, 0, 0, 0.14],
      ],
      8,
      s * 0.054,
    )
    perfil(
      pelo,
      [
        [0.005, 0.022, 0.009, 0.138],
        [0.019, 0.026, 0.009, 0.138],
      ],
      8,
      s * 0.054,
    )
  }
  perfil(piel, [
    [-0.16, 0.055, 0.061, 0.045],
    [-0.125, 0.097, 0.102, 0.037],
    [-0.036, 0.135, 0.138, 0.012],
    [0.076, 0.137, 0.14],
    [0.15, 0.087, 0.107],
    [0.169, 0, 0],
  ])
  perfil(
    piel,
    [
      [-0.084, 0.024, 0.012, 0.14],
      [-0.055, 0.025, 0.033, 0.142],
      [0.01, 0.008, 0.012, 0.15],
    ],
    6,
  )
  perfil(pelo, [
    [-0.103, 0.106, 0.071, -0.075],
    [0.042, 0.147, 0.127, -0.024],
    [0.095, 0.151, 0.162],
    [0.169, 0.125, 0.131, -0.012],
    [0.211, 0.055, 0.062, -0.026],
    [0.215, 0, 0, -0.025],
  ])
  if ([1, 3, 4, 7].includes(i)) {
    perfil(pelo, [
      [0.028, 0.055, 0.05, -0.13],
      [0.139, 0.11, 0.12, -0.169],
      [0.22, 0.09, 0.097, -0.16],
      [0.25, 0, 0, -0.158],
    ])
    perfil(ribete, [
      [0.066, 0.153, 0.153, -0.008],
      [0.09, 0.155, 0.162, -0.004],
    ])
  }

  for (const s of [-1, 1]) {
    pieza('muslo' + s)
    perfil(piel, [
      [-0.09, 0.077, 0.07],
      [0.09, 0.099, 0.102],
      [0.47, 0.117, 0.12],
      [0.78, 0.13, 0.125],
    ])
    perfil(
      (a) => (Math.sin(a) * s > 0.8 ? ribete : pantalon),
      [
        [0.355, 0.127, 0.136],
        [0.65, 0.138, 0.15],
        [0.97, 0.125, 0.126],
        [1.1, 0.077, 0.076],
      ],
    )
    perfil(camiseta, [
      [0.35, 0.128, 0.137],
      [0.394, 0.13, 0.14],
    ])
    pieza('pierna' + s)
    perfil(piel, [
      [0, 0.057, 0.058],
      [0.39, 0.083, 0.09],
      [0.655, 0.095, 0.097, -0.01],
      [1, 0.084, 0.088],
    ])
    perfil(blanco, [
      [0, 0.063, 0.065],
      [0.34, 0.081, 0.083],
      [0.45, 0.092, 0.096],
    ])
    perfil(pantalon, [
      [0.318, 0.082, 0.086],
      [0.373, 0.087, 0.089],
    ])
    perfil(oscuro, [
      [0.745, 0.097, 0.105],
      [0.95, 0.106, 0.118, 0.012],
      [1.08, 0.105, 0.11, 0.009],
      [1.164, 0.079, 0.08],
    ])
    pieza('pie' + s)
    perfil(blanco, [
      [-0.1, 0.077, 0.162, 0.069],
      [-0.072, 0.092, 0.183, 0.069],
      [-0.015, 0.091, 0.176, 0.067],
      [0.04, 0.08, 0.122, 0.008],
      [0.076, 0.065, 0.08],
      [0.08, 0, 0],
    ])
    perfil(pantalon, [
      [-0.08, 0.093, 0.185, 0.068],
      [-0.049, 0.094, 0.186, 0.068],
    ])

    pieza('brazo' + s)
    perfil(piel, [
      [0.12, 0.088, 0.09],
      [0.47, 0.084, 0.084],
      [0.96, 0.067, 0.07],
      [1.13, 0.056, 0.054],
    ])
    perfil(camiseta, [
      [-0.24, 0, 0],
      [-0.145, 0.077, 0.083],
      [0.082, 0.105, 0.11],
      [0.418, 0.099, 0.097],
    ])
    perfil(pantalon, [
      [0.41, 0.1, 0.098],
      [0.495, 0.098, 0.096],
    ])
    pieza('antebrazo' + s)
    perfil(piel, [
      [-0.147, 0.049, 0.048],
      [0.05, 0.071, 0.07],
      [0.26, 0.078, 0.075],
      [0.69, 0.061, 0.059],
      [0.99, 0.046, 0.047],
      [1.19, 0.062, 0.05],
      [1.395, 0.048, 0.038],
      [1.467, 0, 0],
    ])
    perfil(blanco, [
      [0.72, 0.063, 0.062],
      [0.894, 0.056, 0.056],
    ])
  }
  return finalizar(material)
}
