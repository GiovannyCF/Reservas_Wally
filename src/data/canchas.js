// Coordenadas del centro y dimensiones relativas al plano cuadrado de 1254 × 1254.
export const canchas = [
  ['f1', 375, 250, 672, 360],
  ['f2', 375, 645, 672, 358],
  ['f3', 405, 1030, 731, 355],
  ['w1', 849, 178, 131, 264],
  ['w2', 989, 178, 130, 264],
  ['w3', 1131, 178, 133, 264],
].map(([id, px, py, pw, ph]) => {
  const futbol = id[0] === 'f'
  return {
    id,
    futbol,
    nombre: (futbol ? 'Fútbol ' : 'Wally ') + id[1],
    deporte: futbol ? 'Fútbol 5' : 'Wally',
    x: (px - 627) / 10,
    z: (py - 627) / 10,
    w: pw / 10,
    d: ph / 10,
  }
})
export const cancha = (id) => canchas.find((c) => c.id === id)
