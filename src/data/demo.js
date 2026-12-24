export const canchas = [1, 2, 3, 4]
export const horas = Array.from({ length: 16 }, (_, i) => 8 + i)
export const precio = 80
export const anticipo = 40
const nombres = ['Sofía Cruz', 'Leo Vargas', 'María Paz', 'Luis Prado', 'Ana Ríos', 'Nico López']

// Las reservas base son reproducibles para cualquier fecha, sin rellenar el almacenamiento.
export function turnosBase(fecha, hora) {
  const indice = (Number(fecha.replaceAll('-', '')) + hora) % 4
  const ocupadas =
    hora === 20 ? [[1, 4], [3, 4], [1, 3], [4]][indice] : [[2, 3], [3], [1, 4], [2, 4]][indice]
  return ocupadas.map((cancha) => ({
    cancha,
    hora,
    fecha,
    nombre: nombres[(hora + cancha) % nombres.length],
    sena: anticipo,
    precio,
    demo: true,
  }))
}
