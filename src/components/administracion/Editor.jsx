import { useState } from 'react'
import { cancha, canchas } from '../../data/canchas'
import {
  horario,
  horas,
  monto,
  totalTurno,
  activo,
  duracionTexto,
  formato,
} from '../../reservas/disponibilidad'
import { modos } from '../../data/demo'
import { saldo } from '../../reservas/motor'
import { Participantes } from '../comunes/Turno'
import Modal from '../comunes/Modal'

export default function Editor({ accion, db, hacer, ahora, cerrar, hoy }) {
  const { tipo, id, dato } = accion
  const [error, avisar] = useState('')
  const r = db.reservas.find((t) => t.id === id)
  const [d, set] = useState(
    () => r || { ...dato, nombre: '', duracion: 1, personas: 10, confirmados: 10 },
  )
  const cambiar = (v) => set({ ...d, ...v })
  const [opcion, elegir] = useState('devolver')
  const [destino, trasladar] = useState('')
  const form = tipo === 'crear' || tipo === 'editar'
  const mismo = r && ['fecha', 'hora', 'idCancha', 'duracion'].every((k) => d[k] === r[k])
  const total = mismo ? r.total : totalTurno(db.config, d)
  const titulos = {
    crear: 'Nueva reserva',
    editar: 'Editar reserva',
    cancelar: 'Cancelar reserva',
    aprobar: 'Aprobar solicitud',
    rechazar: 'Rechazar solicitud',
    cobrar: 'Cobrar saldo',
  }
  function enviar(e) {
    e.preventDefault()
    try {
      hacer({ tipo, id, dato: d, total, opcion, destino, admin: true })
      cerrar()
    } catch (e) {
      avisar(e.message)
    }
  }
  return (
    <Modal titulo={titulos[tipo]} cerrar={cerrar}>
      <form className="formulario" onSubmit={enviar}>
        {form ? (
          <>
            <label>
              Nombre
              <input
                required
                value={d.nombre}
                maxLength={60}
                placeholder="Nombre de ejemplo"
                onChange={(e) => cambiar({ nombre: e.target.value })}
              />
            </label>
            <label>
              Cancha
              <select
                aria-label="Cancha"
                value={d.idCancha}
                onChange={(e) => cambiar({ idCancha: e.target.value })}
              >
                {canchas.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Fecha
              <input
                type="date"
                min={hoy}
                value={d.fecha}
                onChange={(e) => cambiar({ fecha: e.target.value })}
                required
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label>
                Inicio
                <select
                  value={d.hora}
                  onChange={(e) => cambiar({ hora: +e.target.value, duracion: 1 })}
                >
                  {horario(db.config).map((h) => (
                    <option key={h} value={h}>
                      {h}:00
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Duración
                <select value={d.duracion} onChange={(e) => cambiar({ duracion: +e.target.value })}>
                  {horas(d.hora, horario(db.config).at(-1) + 1).map((h, i) => (
                    <option key={h} value={i + 1}>
                      {i + 1} h
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <Participantes {...d} cambiar={cambiar} total={total} />
            <div className="fila">
              <strong>{modos[r?.modo || db.config.modo]}</strong>
              <b>{monto(total)}</b>
            </div>
            <p className="nota">
              {r
                ? 'Precio anterior ' + monto(r.total) + ' · Abonado ' + monto(r.pagado)
                : 'La reserva creada por el encargado se confirma directamente.'}
            </p>
          </>
        ) : (
          <>
            <p className="break-words">
              {d.nombre} · {cancha(d.idCancha).nombre}
              <br />
              {formato(d.fecha)} · {duracionTexto(d)}
            </p>
            {tipo === 'cancelar' &&
              (d.pagado ? (
                <>
                  <label>
                    Destino de {monto(d.pagado)}
                    <select value={opcion} onChange={(e) => elegir(e.target.value)}>
                      <option value="devolver">Devolver el importe</option>
                      <option value="retener">Retener el importe</option>
                      <option value="trasladar">Trasladar a otra reserva</option>
                    </select>
                  </label>
                  {opcion === 'trasladar' && (
                    <label>
                      Reserva de destino
                      <select required value={destino} onChange={(e) => trasladar(e.target.value)}>
                        <option value="">Selecciona una reserva con saldo</option>
                        {db.reservas
                          .filter(
                            (x) =>
                              x.id !== id &&
                              activo(x, ahora) &&
                              saldo(x) >= d.pagado &&
                              x.fecha >= hoy,
                          )
                          .map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.nombre} · {cancha(x.idCancha).nombre} · {x.fecha} · {x.hora}h ·{' '}
                              {monto(saldo(x))}
                            </option>
                          ))}
                      </select>
                    </label>
                  )}
                </>
              ) : (
                <p>El turno quedará libre. No hay dinero registrado.</p>
              ))}
            {tipo === 'cobrar' && (
              <p>
                Registrar un cobro simulado de <b>{monto(saldo(d))}</b>.
              </p>
            )}
            {tipo === 'aprobar' && (
              <p>
                Confirmar por {monto(total)} · {modos[d.modo]}
              </p>
            )}
            {tipo === 'rechazar' && <p>La cancha quedará disponible sin generar ingresos.</p>}
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="accion">{form ? 'Guardar reserva' : 'Confirmar'}</button>
        <button type="button" className="secundario" onClick={cerrar}>
          Volver
        </button>
      </form>
    </Modal>
  )
}
