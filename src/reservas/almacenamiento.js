import { validar } from './disponibilidad.js'
import { precio, anticipo, canchas, horas } from '../data/demo.js'

export const clave = 'sport-wally.reservas.v1'
export function leer() {
  const datos = JSON.parse(localStorage.getItem(clave) ?? '[]')
  if (
    !Array.isArray(datos) ||
    !datos.every(
      (r) =>
        r &&
        canchas.includes(r.cancha) &&
        horas.includes(r.hora) &&
        typeof r.nombre === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(r.fecha),
    )
  ) {
    throw new Error('Datos locales inválidos')
  }
  return datos
}
export function guardar(dato) {
  const anteriores = leer()
  validar(anteriores, dato)
  const registro = { ...dato, nombre: dato.nombre.trim(), precio, sena: anticipo }
  const nuevos = [registro, ...anteriores]
  localStorage.setItem(clave, JSON.stringify(nuevos))
  return nuevos
}
export function reiniciar() {
  localStorage.removeItem(clave)
}
