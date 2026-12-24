import { cancha } from '../../data/canchas'
import { reloj, estado, monto, duracionTexto, vigente } from '../../reservas/disponibilidad'
import { saldo } from '../../reservas/motor'
import { EstadoReserva } from '../comunes/Turno'
import { Plus } from 'lucide-react'

export function Agenda({ lista, fecha, turnos, filas, abrir, db, ahora }) {
  const visibles = [
    ...new Set([
      ...turnos,
      ...filas.flatMap((r) => Array.from({ length: r.duracion }, (_, i) => r.hora + i)),
    ]),
  ].sort((a, b) => a - b)
  return (
    <div className="bloque tabla">
      <table className="cuadricula">
        <thead>
          <tr>
            <th>Hora</th>
            {lista.map((c) => (
              <th key={c.id}>{c.nombre}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibles.map((h) => (
            <tr key={h}>
              <th>{reloj(h)}</th>
              {lista.map((c) => {
                const r = filas.find(
                  (r) => r.idCancha === c.id && r.hora <= h && r.hora + r.duracion > h,
                )
                const p = db.config.canchas[c.id]
                const enHorario = p.abierto && p.inicio <= h && h < p.fin
                return (
                  <td key={c.id}>
                    {r ? (
                      <button
                        className={'celda ' + r.estado}
                        onClick={() =>
                          abrir({ id: r.id, tipo: r.estado === 'pendiente' ? 'aprobar' : 'editar' })
                        }
                      >
                        <strong>{r.nombre}</strong>
                        <small>
                          {r.estado === 'pendiente'
                            ? 'En revisión'
                            : saldo(r)
                              ? 'Saldo ' + monto(saldo(r))
                              : 'Pagada'}
                        </small>
                      </button>
                    ) : (
                      <button
                        className="celda"
                        disabled={!enHorario || !vigente(fecha, h, ahora)}
                        onClick={() =>
                          abrir({ tipo: 'crear', dato: { idCancha: c.id, hora: h, fecha } })
                        }
                      >
                        {enHorario ? (
                          <>
                            <Plus size={14} />
                            Libre
                          </>
                        ) : (
                          'Cerrada'
                        )}
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function Reservas({ filas, abrir, ahora }) {
  return (
    <section className="bloque listado">
      {!filas.length && <p className="vacio">No hay reservas para esta fecha.</p>}
      {filas.map((r) => {
        const s = estado(r, ahora)
        const boton = (tipo, texto) => (
          <button className="mini" onClick={() => abrir({ id: r.id, tipo })}>
            {texto}
          </button>
        )
        return (
          <article key={r.id} className="registro">
            <div>
              <strong>
                {cancha(r.idCancha).nombre} · {duracionTexto(r)}
              </strong>
              <p className="break-words">
                {r.nombre}
                {r.origen === 'cliente' ? ' · Mi reserva' : ''}
              </p>
              <small>
                {r.confirmados}/{r.personas} jugadores · Total {monto(r.total)}
                {r.cancelacion
                  ? ' · ' + r.cancelacion.opcion + ' ' + monto(r.cancelacion.importe)
                  : ''}
              </small>
            </div>
            <div>
              <EstadoReserva r={r} ahora={ahora} />
              {s === 'confirmada' && (
                <small className="block mt-1">
                  Abonado {monto(r.pagado)} · Saldo {monto(saldo(r))}
                </small>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {s === 'pendiente' && (
                <>
                  {boton('aprobar', 'Aprobar')}
                  {boton('rechazar', 'Rechazar')}
                </>
              )}
              {s === 'confirmada' && (
                <>
                  {saldo(r) > 0 && boton('cobrar', 'Cobrar saldo')}
                  {boton('editar', 'Editar')}
                  {boton('cancelar', 'Cancelar')}
                </>
              )}
            </div>
          </article>
        )
      })}
    </section>
  )
}
