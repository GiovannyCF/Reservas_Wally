import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  diaLocal,
  sumar,
  reloj,
  libres,
  turno,
  validar,
  vigente,
  inicial,
} from '../src/reservas/disponibilidad.js'
import { guardar, leer, reiniciar } from '../src/reservas/almacenamiento.js'

const ahora = new Date(2026, 11, 24, 11, 30)
const fecha = diaLocal(ahora)
const reserva = { nombre: 'Andrea', cancha: 2, fecha, hora: 20 }

test('fecha local, cambio de año y última hora', () => {
  assert.equal(sumar('2026-12-31', 1), '2027-01-01')
  assert.equal(reloj(24), '00:00')
  assert.deepEqual(inicial(ahora), { fecha: '2026-12-24', hora: 20 })
  assert.equal(vigente(fecha, 10, ahora), false)
  assert.equal(vigente(fecha, 11, ahora), true)
})
test('la agenda comparte la disponibilidad de la cancha y la fecha', () => {
  assert.deepEqual(libres([], fecha, 20), [2, 3])
  assert.deepEqual(libres([reserva], fecha, 20), [3])
  assert.equal(turno([reserva], fecha, 20).length, 3)
  assert.deepEqual(libres([reserva], sumar(fecha, 1), 20), [1, 2])
  assert.deepEqual(libres([reserva], fecha, 19), libres([], fecha, 19))
})
test('rechaza turnos ocupados, anteriores, duplicados y nombres vacíos', () => {
  assert.throws(() => validar([], { ...reserva, cancha: 1 }, ahora), /reservada/)
  assert.throws(() => validar([], { ...reserva, hora: 10 }, ahora), /pasó/)
  assert.throws(() => validar([reserva], reserva, ahora), /reservada/)
  assert.throws(() => validar([], { ...reserva, nombre: ' ' }, ahora), /nombre/)
  assert.doesNotThrow(() => validar([], reserva, ahora))
})
test('persistencia y reinicio aislado de la demo', () => {
  const db = new Map([['otraApp', 'conservar']])
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k) => db.get(k),
      setItem: (k, v) => db.set(k, v),
      removeItem: (k) => db.delete(k),
    },
  })
  const dato = { ...reserva, fecha: sumar(diaLocal(new Date()), 1) }
  guardar(dato)
  assert.equal(leer()[0].sena, 40)
  assert.throws(() => guardar(dato), /reservada/)
  reiniciar()
  assert.deepEqual(leer(), [])
  assert.equal(db.get('otraApp'), 'conservar')
})
