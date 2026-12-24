import { inicialConfig, nombres, modos } from '../data/demo.js'
import { cancha, canchas } from '../data/canchas.js'
import {
  disponibilidad,
  estado,
  diaLocal,
  horas,
  sumar,
  vigente,
  precios,
  suma,
  activo,
} from './disponibilidad.js'

function exigir(condicion, mensaje) {
  if (!condicion) throw new Error(mensaje)
}
function nuevoId() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
}
export const anticipo = (modo, total) => (modo === 'qr' ? total : modo === 'sena' ? total / 2 : 0)
export const saldo = (r) => (r.estado === 'confirmada' ? r.total - r.pagado : 0)
function movimiento(db, r, valor, tipo, ahora) {
  if (valor)
    db.caja.push({
      id: r.id,
      fecha: diaLocal(new Date(ahora)),
      momento: ahora,
      valor,
      tipo,
      nombre: r.nombre,
      cancha: r.idCancha,
    })
}
function confirmar(db, r, ahora) {
  r.estado = 'confirmada'
  r.pagado = anticipo(r.modo, r.total)
  movimiento(db, r, r.pagado, r.modo === 'sena' ? 'Seña' : 'Pago QR', ahora)
}
export function semilla(ahora = Date.now()) {
  const db = { config: inicialConfig(), reservas: [], caja: [], revision: 0 }
  const hoy = diaLocal(new Date(ahora))
  // Una fila persistente por turno de muestra, para permitir editar y cancelar.
  for (let i = -6; i < 8; i++)
    for (const h of horas()) {
      const offset = (i * 7 + h * 5 + 120) % 6
      const ids =
        i === 0 && h === 20
          ? ['f2', 'w1', 'w3']
          : i === 1 && h === 20
            ? ['f1', 'w3']
            : Array.from(
                { length: 1 + ((offset + i + 20) % 3) },
                (_, k) => canchas[(offset + k * 2) % 6].id,
              )
      ids.forEach((id, k) => {
        if (i >= 0 && h === 20 && id === 'w2') return
        const fecha = sumar(hoy, i)
        const r = {
          id: 'demo-' + fecha + '-' + h + '-' + id,
          fecha,
          hora: h,
          duracion: 1,
          idCancha: id,
          nombre: nombres[(h + k * 3 + i + 12) % 12],
          origen: 'demo',
          modo: i < 0 ? 'qr' : ['sena', 'qr', 'cancha'][k],
          personas: 10,
          confirmados: 8,
        }
        r.importes = precios(db.config, r)
        r.total = suma(r.importes)
        confirmar(db, r, Math.min(ahora, new Date(fecha + 'T12:00').getTime()))
        db.reservas.push(r)
      })
    }
  return db
}
function validarTurno(db, t, ahora, ignorar) {
  exigir(
    cancha(t.idCancha) &&
      Number.isInteger(t.hora) &&
      Number.isInteger(t.duracion) &&
      t.duracion > 0 &&
      t.duracion <= 24,
    'Selecciona cancha, hora y duración.',
  )
  exigir(
    /^\d{4}-\d{2}-\d{2}$/.test(t.fecha) &&
      diaLocal(new Date(t.fecha + 'T12:00')) === t.fecha &&
      vigente(t.fecha, t.hora, ahora),
    'Selecciona un turno vigente.',
  )
  exigir(
    disponibilidad(db, t.idCancha, t, ahora, ignorar) === 'libre',
    'El turno ya no está libre. Prueba otra hora o cancha.',
  )
}
export function modificar(actual, accion, ahora = Date.now()) {
  const db = structuredClone(actual)
  db.revision++
  const { tipo, id, dato } = accion
  const r = db.reservas.find((r) => r.id === id)
  for (const registro of db.reservas) registro.estado = estado(registro, ahora)
  if (tipo === 'reiniciar') return { ...semilla(ahora), revision: db.revision }
  if (tipo === 'config') {
    exigir(
      modos[dato.modo] &&
        Number.isInteger(dato.minutos) &&
        dato.minutos >= 1 &&
        dato.minutos <= 120,
      'El plazo debe ser de 1 a 120 minutos.',
    )
    for (const { id, nombre } of canchas) {
      const c = dato.canchas[id]
      exigir(
        [c.inicio, c.fin, c.tarde, c.noche].every(Number.isInteger) &&
          c.inicio >= 0 &&
          c.fin <= 24 &&
          c.inicio < c.fin &&
          Math.min(c.tarde, c.noche) > 0,
        nombre + ': revisa los horarios y tarifas.',
      )
      const prev = db.config.canchas[id]
      if (prev.abierto !== c.abierto || prev.inicio !== c.inicio || prev.fin !== c.fin) {
        const afectadas = db.reservas.filter(
          (t) =>
            activo(t, ahora) &&
            t.idCancha === id &&
            vigente(t.fecha, t.hora, ahora) &&
            (!c.abierto || t.hora < c.inicio || t.hora + t.duracion > c.fin),
        )
        exigir(
          !afectadas.length || accion.aceptar,
          nombre +
            ': el cambio afecta a ' +
            afectadas.length +
            ' reservas. Confirma para mantenerlas y cerrar solo las nuevas solicitudes.',
        )
      }
    }
    db.config = structuredClone(dato)
    return db
  }
  if (tipo === 'crear' || tipo === 'editar') {
    const edita = tipo === 'editar'
    if (edita) exigir(r && activo(r, ahora), 'La reserva ya no está activa.')
    const { idCancha, fecha, hora, duracion, nombre, personas, confirmados } = dato
    const t = { idCancha, fecha, hora, duracion, nombre: nombre.trim(), personas, confirmados }
    exigir(t.nombre && t.nombre.length <= 60, 'Escribe un nombre de hasta 60 caracteres.')
    exigir(
      Number.isInteger(personas) &&
        personas >= 1 &&
        personas <= 10 &&
        Number.isInteger(confirmados) &&
        confirmados >= 1 &&
        confirmados <= personas,
      'Revisa la cantidad de jugadores y confirmados.',
    )
    const mismo = edita && ['idCancha', 'fecha', 'hora', 'duracion'].every((k) => r[k] === t[k])
    if (!mismo) validarTurno(db, t, ahora, edita ? id : undefined)
    t.importes = mismo ? r.importes : precios(db.config, t)
    t.total = suma(t.importes)
    exigir(
      accion.total === undefined || accion.total === t.total,
      'El importe cambió. Revisa el turno.',
    )
    if (edita) {
      exigir(
        r.pagado <= t.total,
        'El nuevo precio es menor que lo abonado. Cancela y gestiona la devolución primero.',
      )
      Object.assign(r, t)
    } else {
      const manual = db.config.manual && !accion.admin
      const nuevo = {
        ...t,
        id: nuevoId(),
        origen: accion.admin ? 'admin' : 'cliente',
        creada: ahora,
        modo: db.config.modo,
        pagado: 0,
        estado: 'pendiente',
        vence: manual ? ahora + db.config.minutos * 60000 : null,
      }
      if (!manual) confirmar(db, nuevo, ahora)
      db.reservas.unshift(nuevo)
    }
    return db
  }
  exigir(r && activo(r, ahora), 'Esta solicitud venció o ya se cerró.')
  if (tipo === 'aprobar' || tipo === 'rechazar') {
    exigir(r.estado === 'pendiente', 'Esta solicitud ya se revisó.')
    if (tipo === 'aprobar') {
      exigir(vigente(r.fecha, r.hora, ahora), 'El turno ya comenzó.')
      confirmar(db, r, ahora)
    } else r.estado = 'rechazada'
  } else if (tipo === 'cobrar') {
    exigir(saldo(r) > 0, 'No hay saldo pendiente.')
    movimiento(db, r, saldo(r), 'Cobro de saldo', ahora)
    r.pagado = r.total
  } else if (tipo === 'cancelar') {
    exigir(r.estado === 'confirmada', 'La solicitud sigue pendiente.')
    const opcion = r.pagado ? accion.opcion : 'sin pago'
    exigir(
      ['devolver', 'retener', 'trasladar', 'sin pago'].includes(opcion) &&
        !(r.pagado && opcion === 'sin pago'),
      'Elige el destino del dinero.',
    )
    if (opcion === 'devolver') movimiento(db, r, -r.pagado, 'Devolución', ahora)
    if (opcion === 'trasladar') {
      const destino = db.reservas.find((x) => x.id === accion.destino)
      exigir(
        destino && destino !== r && saldo(destino) >= r.pagado,
        'Elige otra reserva confirmada con saldo suficiente.',
      )
      destino.pagado += r.pagado
      r.destino = destino.id
    }
    r.cancelacion = { opcion, fecha: ahora, importe: r.pagado }
    if (opcion !== 'retener') r.pagado = 0
    r.estado = 'cancelada'
  } else throw new Error('Opción no reconocida.')
  return db
}
