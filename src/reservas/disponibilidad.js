import { canchas } from '../data/canchas.js'
export const dos = (n) => String(n).padStart(2, '0')
export const reloj = (h) => dos(h % 24) + ':00'
export const monto = (n) =>
  'Bs ' +
  Number(n).toLocaleString('es-BO', {
    minimumFractionDigits: n % 1 ? 2 : 0,
    maximumFractionDigits: 2,
  })
export const diaLocal = (d) => [d.getFullYear(), dos(d.getMonth() + 1), dos(d.getDate())].join('-')
export function sumar(fecha, dias) {
  const d = new Date(fecha + 'T12:00')
  d.setDate(d.getDate() + dias)
  return diaLocal(d)
}
export function formato(fecha, opciones = { day: 'numeric', month: 'long', weekday: 'long' }) {
  return new Date(fecha + 'T12:00').toLocaleDateString('es', opciones)
}
export const horas = (inicio = 15, fin = 22) =>
  Array.from({ length: Math.max(0, fin - inicio) }, (_, i) => i + inicio)
export function horario(config) {
  const datos = Object.values(config.canchas).filter((a) => a.abierto)
  if (!datos.length) return horas()
  return horas(Math.min(...datos.map((c) => c.inicio)), Math.max(...datos.map((c) => c.fin)))
}
export function vigente(fecha, h, ahora) {
  const d = new Date(ahora)
  return (
    fecha > diaLocal(d) ||
    (fecha === diaLocal(d) && new Date(fecha + 'T' + dos(h) + ':00').getTime() >= ahora)
  )
}
export function inicial(config, ahora = Date.now()) {
  const hoy = diaLocal(new Date(ahora)),
    turnos = horario(config)
  const aptos = turnos.filter((h) => vigente(hoy, h, ahora))
  const lista = aptos.length ? aptos : turnos
  return {
    fecha: aptos.length ? hoy : sumar(hoy, 1),
    hora: lista.find((h) => h >= 20) ?? lista.at(-1),
    duracion: 1,
  }
}
export function tarifa(config, id, h) {
  return config.canchas[id][h >= 19 ? 'noche' : 'tarde']
}
export function precios(config, { idCancha, hora, duracion }) {
  return horas(hora, hora + duracion).map((h) => tarifa(config, idCancha, h))
}
export const suma = (lista) => lista.reduce((a, b) => a + b, 0)
export const totalTurno = (config, t) => suma(precios(config, t))
export const estado = (r, ahora) =>
  r.estado === 'pendiente' && r.vence <= ahora ? 'vencida' : r.estado
export const activo = (r, ahora) => ['pendiente', 'confirmada'].includes(estado(r, ahora))
export function disponibilidad(db, id, t, ahora, ignorar) {
  const c = db.config.canchas[id]
  const cruce = db.reservas.find(
    (r) =>
      r.id !== ignorar &&
      r.idCancha === id &&
      r.fecha === t.fecha &&
      activo(r, ahora) &&
      r.hora < t.hora + t.duracion &&
      r.hora + r.duracion > t.hora,
  )
  if (cruce) return cruce.estado === 'pendiente' ? 'pendiente' : 'reservada'
  if (!c?.abierto) return 'mantenimiento'
  return t.hora < c.inicio || t.hora + t.duracion > c.fin ? 'cerrada' : 'libre'
}
export const estadosMapa = (db, t, ahora) =>
  Object.fromEntries(canchas.map((c) => [c.id, disponibilidad(db, c.id, t, ahora)]))
export const etiquetas = {
  libre: 'Disponible',
  reservada: 'Reservada',
  pendiente: 'En revisión',
  cerrada: 'Fuera de horario',
  mantenimiento: 'Mantenimiento',
  confirmada: 'Confirmada',
  rechazada: 'Rechazada',
  vencida: 'Vencida',
  cancelada: 'Cancelada',
}
export const duracionTexto = (t) => reloj(t.hora) + ' – ' + reloj(t.hora + t.duracion)
export function contador(r, ahora) {
  const s = Math.max(0, Math.ceil((r.vence - ahora) / 1000))
  return dos(Math.floor(s / 60)) + ':' + dos(s % 60)
}
