import test from 'node:test'
import assert from 'node:assert/strict'
import { inicialConfig } from '../src/data/demo.js'
import {
  estado,
  disponibilidad,
  totalTurno,
  inicial,
  sumar,
  contador,
  suma,
  estadosMapa,
} from '../src/reservas/disponibilidad.js'
import { semilla, modificar, saldo } from '../src/reservas/motor.js'
import { ejecutar, leer, clave } from '../src/reservas/almacenamiento.js'

const ahora = new Date(2026, 11, 24, 10, 30).getTime()
const turno = {
  fecha: '2026-12-24',
  idCancha: 'f1',
  hora: 18,
  duracion: 2,
  nombre: 'Demo',
  personas: 10,
  confirmados: 6,
}
const base = (config = {}) => ({
  config: { ...inicialConfig(), ...config },
  reservas: [],
  caja: [],
  revision: 0,
})
const crear = (db = base(), d = {}) =>
  modificar(db, { tipo: 'crear', dato: { ...turno, ...d } }, ahora)
const accion = (db, tipo, extra = {}, tiempo = ahora) =>
  modificar(db, { tipo, id: db.reservas[0].id, ...extra }, tiempo)
const neto = (db) => suma(db.caja.map((c) => c.valor))
test('Fechas locales, cierre y cambio de año', () => {
  assert.equal(sumar('2026-12-31', 1), '2027-01-01')
  assert.equal(
    inicial(inicialConfig(), new Date(2026, 11, 24, 21, 15).getTime()).fecha,
    '2026-12-25',
  )
  assert.throws(() => crear(base(), { fecha: '2027-02-29' }), /vigente/)
  assert.throws(() => crear(base(), { fecha: '2026-12-23' }), /vigente/)
})
test('La demo tiene seis canchas y permite repetir el recorrido', () => {
  const db = semilla(ahora)
  const mapa = estadosMapa(db, inicial(db.config, ahora), ahora)
  assert.equal(Object.keys(mapa).length, 6)
  assert.equal(mapa.w2, 'libre')
  assert.equal(mapa.f2, 'reservada')
  assert.equal(new Set(db.reservas.map((r) => r.id)).size, db.reservas.length)
})
test('Tarifa por tramo, importe congelado y nueva tarifa al reprogramar', () => {
  assert.equal(totalTurno(inicialConfig(), { ...turno, idCancha: 'w1' }), 120)
  const db = crear()
  const r = db.reservas[0]
  assert.deepEqual(r.importes, [120, 150])
  assert.equal(r.total, 270)
  assert.equal(r.pagado, 135)
  const config = structuredClone(db.config)
  config.canchas.f1.noche = 170
  const otra = accion(db, 'config', { dato: config })
  assert.equal(accion(otra, 'editar', { dato: { ...r, nombre: 'Ana' } }).reservas[0].total, 270)
  assert.equal(accion(otra, 'editar', { dato: { ...r, hora: 19 } }).reservas[0].total, 340)
  assert.throws(() => accion(otra, 'editar', { dato: { ...r, idCancha: 'w1' } }), /menor/)
})
test('Se impiden cruces parciales y fuera de horario, se permiten turnos contiguos', () => {
  const db = crear()
  for (const hora of [17, 18, 19, 21]) assert.throws(() => crear(db, { hora }), /libre/)
  assert.equal(crear(db, { hora: 20 }).reservas.length, 2)
  assert.throws(() => crear(db, { confirmados: 11 }), /jugadores/)
  assert.throws(() => crear(db, { nombre: ' ' }), /nombre/)
})
test('Solicitud manual bloquea hasta el vencimiento y no genera cobros', () => {
  const db = crear(base({ manual: true, minutos: 7 }))
  const r = db.reservas[0]
  assert.equal(contador(r, ahora), '07:00')
  assert.equal(disponibilidad(db, 'f1', turno, r.vence - 1), 'pendiente')
  assert.equal(disponibilidad(db, 'f1', turno, r.vence), 'libre')
  assert.equal(estado(r, r.vence), 'vencida')
  assert.throws(() => accion(db, 'aprobar', {}, r.vence), /venció/)
  assert.equal(neto(db), 0)
  assert.equal(disponibilidad(accion(db, 'rechazar'), 'f1', turno, ahora), 'libre')
})
test('Aprobar, cobrar una vez y devolver el total', () => {
  const db = accion(crear(base({ manual: true })), 'aprobar')
  assert.equal(neto(db), 135)
  assert.throws(() => accion(db, 'aprobar'), /revisó/)
  const pagada = accion(db, 'cobrar')
  assert.equal(neto(pagada), 270)
  assert.throws(() => accion(pagada, 'cobrar'), /saldo/)
  const cancelada = accion(pagada, 'cancelar', { opcion: 'devolver' })
  assert.equal(neto(cancelada), 0)
  assert.equal(disponibilidad(cancelada, 'f1', turno, ahora), 'libre')
  assert.throws(() => accion(cancelada, 'cancelar', { opcion: 'devolver' }), /cerró/)
})
test('QR, pago en cancha y retención', () => {
  const qr = crear(base({ modo: 'qr' }))
  assert.equal(saldo(qr.reservas[0]), 0)
  assert.equal(neto(accion(qr, 'cancelar', { opcion: 'retener' })), 270)
  const local = crear(base({ modo: 'cancha' }))
  assert.equal(neto(local), 0)
  assert.equal(neto(accion(local, 'cobrar')), 270)
})
test('Traslado aplica el abono sin duplicarlo en caja', () => {
  const db = crear(crear(), { idCancha: 'f2' })
  const destino = db.reservas[1].id
  const otro = accion(db, 'cancelar', { opcion: 'trasladar', destino })
  assert.equal(saldo(otro.reservas[1]), 0)
  assert.equal(neto(otro), neto(db))
  assert.throws(() => accion(db, 'cancelar', { opcion: 'trasladar' }), /saldo/)
})
test('Cerrar una cancha advierte y conserva los turnos existentes', () => {
  const db = crear()
  const dato = inicialConfig()
  dato.canchas.f1.abierto = false
  assert.throws(() => accion(db, 'config', { dato }), /afecta/)
  const nuevo = accion(db, 'config', { dato, aceptar: true })
  assert.equal(disponibilidad(nuevo, 'f1', turno, ahora), 'reservada')
  assert.equal(disponibilidad(nuevo, 'f1', { ...turno, hora: 20 }, ahora), 'mantenimiento')
  assert.throws(() => crear(nuevo, { hora: 20 }), /libre/)
})
test('Persistencia, revisión obsoleta y reinicio aislado', () => {
  const data = new Map([['sport-wally.reservas.v1', 'anterior']])
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) },
  })
  try {
    const db = leer()
    ejecutar({ tipo: 'config', dato: { ...db.config, manual: true } }, 0)
    assert.equal(leer().config.manual, true)
    assert.throws(() => ejecutar({ tipo: 'reiniciar' }, 0), /otra pestaña/)
    ejecutar({ tipo: 'reiniciar' }, 1)
    assert.equal(leer().config.manual, false)
    assert.equal(data.get('sport-wally.reservas.v1'), 'anterior')
    data.set(clave, '{')
    assert.throws(leer)
  } finally {
    delete globalThis.localStorage
  }
})

test('Los números de cancha iguales en distintos deportes no comparten disponibilidad', () => {
  const db = crear(crear(base(), { idCancha: 'f2' }), { idCancha: 'w2' })
  assert.equal(db.reservas.length, 2)
  assert.equal(suma(db.reservas.map((r) => r.total)), 390)
})
test('Modos de pago, aprobación, rechazo y vencimiento después de recuperar los registros', () => {
  for (const [modo, pago] of [
    ['sena', 135],
    ['qr', 270],
    ['cancha', 0],
  ]) {
    for (const manual of [true, false]) {
      const db = JSON.parse(JSON.stringify(crear(base({ manual, modo }))))
      if (manual) {
        assert.equal(neto(db), 0)
        assert.equal(accion(db, 'rechazar').reservas[0].estado, 'rechazada')
        assert.equal(estado(db.reservas[0], ahora + 16 * 60000), 'vencida')
      }
      const confirmado = manual ? accion(db, 'aprobar') : db
      assert.equal(neto(confirmado), pago)
      assert.equal(saldo(confirmado.reservas[0]), 270 - pago)
    }
  }
})
