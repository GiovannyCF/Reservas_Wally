import { canchas, horas, turnosBase } from '../data/demo.js'

export const dos = (n) => String(n).padStart(2, '0')
export const reloj = (h) => dos(h % 24) + ':00'
export const diaLocal = (d) => [d.getFullYear(), dos(d.getMonth() + 1), dos(d.getDate())].join('-')
export function sumar(fecha, dias) {
  const d = new Date(fecha + 'T12:00')
  d.setDate(d.getDate() + dias)
  return diaLocal(d)
}
export function formato(fecha, opciones = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return new Date(fecha + 'T12:00').toLocaleDateString('es', opciones)
}

export function inicial(ahora = new Date()) {
  const hoy = diaLocal(ahora)
  const hora = Math.max(ahora.getHours(), 8)
  return { fecha: hoy, hora: hora <= 20 ? 20 : hora }
}
export function vigente(fecha, hora, ahora = new Date()) {
  const hoy = diaLocal(ahora)
  return fecha > hoy || (fecha === hoy && hora >= ahora.getHours())
}
export function turno(reservas, fecha, hora) {
  return [
    ...turnosBase(fecha, hora),
    ...reservas.filter((r) => r.fecha === fecha && r.hora === hora),
  ]
}
export function libres(reservas, fecha, hora) {
  const filas = turno(reservas, fecha, hora)
  return canchas.filter((id) => !filas.some((r) => r.cancha === id))
}
export function validar(reservas, dato, ahora = new Date()) {
  const { fecha, hora, cancha, nombre } = dato
  if (!nombre?.trim()) throw new Error('Escribe un nombre para la reserva.')
  if (!horas.includes(hora) || !vigente(fecha, hora, ahora))
    throw new Error('El turno ya pasó. Elige otra hora.')
  if (!libres(reservas, fecha, hora).includes(cancha))
    throw new Error('Esta cancha ya está reservada. Elige otra.')
}
