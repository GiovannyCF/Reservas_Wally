import { useState } from 'react'
import { Clock3, CalendarDays, Copy, MessageCircle, Users } from 'lucide-react'
import { cancha } from '../../data/canchas'
import { modos } from '../../data/demo'
import {
  contador,
  duracionTexto,
  estado,
  etiquetas,
  formato,
  monto,
  reloj,
} from '../../reservas/disponibilidad'
import { saldo } from '../../reservas/motor'
import { Balon } from '../mapa/Mapa'

export function Participantes({ personas, confirmados, cambiar, total }) {
  return (
    <div className="participantes">
      <div className="grid grid-cols-2 gap-3">
        <label>
          Jugadores
          <select
            value={personas}
            onChange={(e) =>
              cambiar({
                personas: +e.target.value,
                confirmados: Math.min(confirmados, +e.target.value),
              })
            }
          >
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        <label>
          Confirmados
          <select value={confirmados} onChange={(e) => cambiar({ confirmados: +e.target.value })}>
            {Array.from({ length: personas }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="nota">
        <Users />
        {monto(total / personas)} por persona · {faltan(personas - confirmados)}
      </p>
    </div>
  )
}
function faltan(n) {
  return n === 0 ? 'Equipo completo' : n === 1 ? 'Falta 1 jugador' : 'Faltan ' + n + ' jugadores'
}
export function EstadoReserva({ r, ahora }) {
  const tipo = estado(r, ahora)
  return (
    <span className={'estado ' + tipo}>
      {etiquetas[tipo]}
      {tipo === 'pendiente' ? ' · ' + contador(r, ahora) : ''}
    </span>
  )
}
export function DatosTurno({ r }) {
  const campo = cancha(r.idCancha)
  return (
    <div className="datos">
      <div className="fila">
        <strong>
          <Balon futbol={campo.futbol} />
          {campo.nombre}
        </strong>
        <b>{monto(r.total)}</b>
      </div>
      <span>
        <CalendarDays />
        {formato(r.fecha, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </span>
      <span>
        <Clock3 />
        {duracionTexto(r)}
      </span>
      {r.importes.length > 1 && (
        <details>
          <summary>Precio por hora</summary>
          {r.importes.map((v, i) => (
            <div key={i} className="fila">
              <span>{reloj(i + r.hora)}</span>
              {monto(v)}
            </div>
          ))}
        </details>
      )}
    </div>
  )
}
export default function Turno({ r, ahora }) {
  const [nota, avisar] = useState('')
  const tipo = estado(r, ahora)
  const invita =
    '¡Partido en SPORT 3! ' +
    cancha(r.idCancha).nombre +
    ', Miraflores, Tarija. ' +
    formato(r.fecha) +
    ', ' +
    duracionTexto(r) +
    '. ' +
    faltan(r.personas - r.confirmados) +
    '. Aporte por persona: ' +
    monto(r.total / r.personas) +
    '. ¿Te sumas?'
  return (
    <article className="ticket">
      <div className="fila mb-3">
        <EstadoReserva r={r} ahora={ahora} />
        <small>#{r.id.slice(-6).toUpperCase()}</small>
      </div>
      <DatosTurno r={r} />
      <p className="mt-3 break-words">
        {r.nombre} · {modos[r.modo]}
      </p>
      {tipo === 'pendiente' && (
        <p className="nota">
          Abonado {monto(0)} · Saldo {monto(r.total)}
        </p>
      )}
      {tipo === 'pendiente' && (
        <p className="nota">
          La cancha está apartada hasta que el encargado apruebe la solicitud o termine el plazo.
        </p>
      )}
      {tipo === 'vencida' && (
        <p className="nota">El plazo terminó. Elige otro turno para volver a solicitarla.</p>
      )}
      {tipo === 'cancelada' && r.cancelacion.importe > 0 && (
        <p className="nota">
          {
            { devolver: 'Devuelto', retener: 'Retenido', trasladar: 'Trasladado' }[
              r.cancelacion.opcion
            ]
          }{' '}
          · {monto(r.cancelacion.importe)}
        </p>
      )}
      {tipo === 'confirmada' && (
        <>
          <p className="nota">
            Abonado {monto(r.pagado)} · Saldo {monto(saldo(r))}
          </p>
          <p className="nota">
            {faltan(r.personas - r.confirmados)} · {monto(r.total / r.personas)} por persona
          </p>
          <div className="flex gap-2 mt-3">
            <a
              className="secundario flex-1"
              href={'https://wa.me/?text=' + encodeURIComponent(invita)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              Invitar por WhatsApp
            </a>
            <button
              className="secundario"
              aria-label="Copiar invitación"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(invita)
                  avisar('Invitación copiada')
                } catch {
                  avisar(invita)
                }
              }}
            >
              <Copy />
            </button>
          </div>
          {nota && (
            <p role="status" className="nota">
              {nota}
            </p>
          )}
        </>
      )}
      <small className="block mt-3">Demostración · Sin validez de pago</small>
    </article>
  )
}
