import { CalendarDays, ChevronLeft, ChevronRight, Clock3, Timer } from 'lucide-react'
import { formato, sumar, reloj, vigente, horario } from '../../reservas/disponibilidad'
export default function Horario({ t, hoy, config, cambiar, ahora }) {
  const { fecha, hora, duracion } = t
  const hs = horario(config)
  const limite = sumar(hoy, 30)
  let inicio = hoy
  while (sumar(inicio, 4) < fecha) inicio = sumar(inicio, 5)
  if (sumar(inicio, 4) > limite) inicio = sumar(limite, -4)
  function elegir(d, h) {
    if (!vigente(d, h, ahora)) h = hs.find((v) => vigente(d, v, ahora))
    if (h === undefined) return
    cambiar({ ...t, fecha: d, hora: h, duracion: Math.min(duracion, hs.at(-1) - h + 1) })
  }
  return (
    <>
      <div className="fila">
        <h3>
          <CalendarDays />
          Fecha
        </h3>
        <div className="mes">
          <button
            className="icono"
            onClick={() => elegir(sumar(inicio, -1), hora)}
            disabled={inicio === hoy}
            aria-label="Días anteriores"
          >
            <ChevronLeft />
          </button>
          <span className="mes-largo">
            {formato(fecha, { month: 'long', year: 'numeric' }).replace(' de ', ' ')}
          </span>
          <span className="mes-corto">
            {formato(fecha, { month: 'short', year: 'numeric' }).replace(' de ', ' ')}
          </span>
          <button
            className="icono"
            onClick={() => elegir(sumar(inicio, 5), hora)}
            disabled={sumar(inicio, 4) === limite}
            aria-label="Días siguientes"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="dias grid grid-cols-5 gap-2" role="group" aria-label="Fecha">
        {Array.from({ length: 5 }, (_, i) => sumar(inicio, i)).map((d) => (
          <button
            key={d}
            disabled={!vigente(d, hs.at(-1), ahora)}
            className="opcion"
            aria-label={formato(d)}
            aria-pressed={d === fecha}
            onClick={() => elegir(d, hora)}
          >
            {d === hoy ? 'Hoy' : formato(d, { weekday: 'short' }).replace('.', '')}
            <b>{d.slice(-2)}</b>
          </button>
        ))}
      </div>
      <div className="fila">
        <h3>
          <Clock3 />
          Hora de inicio
        </h3>
      </div>
      <div className="horas grid grid-cols-4 gap-2" role="group" aria-label="Hora de inicio">
        {hs.map((h) => (
          <button
            className="opcion"
            key={h}
            aria-pressed={hora === h}
            disabled={!vigente(fecha, h, ahora)}
            onClick={() => elegir(fecha, h)}
          >
            {reloj(h)}
          </button>
        ))}
      </div>
      <label className="fila">
        <span className="sub">
          <Timer />
          Duración
        </span>
        <select
          aria-label="Duración"
          value={duracion}
          onChange={(e) => cambiar({ ...t, duracion: +e.target.value })}
        >
          {hs
            .filter((h) => h >= hora)
            .map((h, i) => (
              <option key={h} value={i + 1}>
                {i + 1} h · hasta {reloj(h + 1)}
              </option>
            ))}
        </select>
      </label>
    </>
  )
}
