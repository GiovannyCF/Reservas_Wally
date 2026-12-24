import { useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { canchas, horas } from '../../data/demo'
import { formato, reloj, sumar, turno } from '../../reservas/disponibilidad'

export default function Agenda({ fecha, datos, cambiar }) {
  const [cancha, filtrar] = useState('')
  const filas = horas
    .flatMap((h) => turno(datos, fecha, h))
    .filter((r) => !cancha || r.cancha === Number(cancha))
  return (
    <section className="agenda">
      <div className="filtros flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            className="icono"
            aria-label="Día anterior"
            onClick={() => cambiar(sumar(fecha, -1))}
          >
            <ChevronLeft />
          </button>
          <label>
            <CalendarDays />
            {formato(fecha, { day: 'numeric', month: 'short', year: 'numeric' })}
            <input
              type="date"
              aria-label="Fecha de agenda"
              value={fecha}
              onChange={(e) => {
                if (e.target.value) cambiar(e.target.value)
              }}
            />
          </label>
          <button
            className="icono"
            aria-label="Día siguiente"
            onClick={() => cambiar(sumar(fecha, 1))}
          >
            <ChevronRight />
          </button>
        </div>
        <select
          aria-label="Filtrar por cancha"
          value={cancha}
          onChange={(e) => filtrar(e.target.value)}
        >
          <option value="">Todas las canchas</option>
          {canchas.map((c) => (
            <option key={c} value={c}>
              Cancha {c}
            </option>
          ))}
        </select>
        <strong className="ml-auto text-sm text-suave">
          {filas.length} reservas · Bs {filas.reduce((s, r) => s + r.sena, 0)} en señas
        </strong>
      </div>
      <table>
        <thead>
          <tr>
            <th>Turno</th>
            <th>Cancha</th>
            <th>Cliente</th>
            <th>Seña simulada</th>
            <th>Saldo</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((r) => (
            <tr key={r.hora + '-' + r.cancha} className={r.demo ? '' : 'nueva'}>
              <td>
                {reloj(r.hora)} – {reloj(r.hora + 1)}
              </td>
              <td>Cancha {r.cancha}</td>
              <td>
                {r.nombre}
                {!r.demo && <small>Mi reserva</small>}
              </td>
              <td>Bs {r.sena} · Pagada</td>
              <td>Bs {r.precio - r.sena}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!filas.length && <p className="text-center py-12">No hay reservas para esta selección.</p>}
    </section>
  )
}
