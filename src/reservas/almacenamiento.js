import { semilla, modificar } from './motor.js'
export const clave = 'sport3.demo.v1'
export function leer() {
  const raw = localStorage.getItem(clave)
  if (raw === null) {
    const db = semilla()
    localStorage.setItem(clave, JSON.stringify(db))
    return db
  }
  const db = JSON.parse(raw)
  if (!Array.isArray(db?.reservas) || !Array.isArray(db.caja) || !db.config?.canchas)
    throw Error('Datos locales inválidos')
  return db
}
export function ejecutar(accion, revision) {
  const db = leer()
  if (db.revision !== revision)
    throw Error('Los datos cambiaron en otra pestaña. Revisa el turno y vuelve a intentarlo.')
  const nuevo = modificar(db, accion)
  localStorage.setItem(clave, JSON.stringify(nuevo))
  return nuevo
}
