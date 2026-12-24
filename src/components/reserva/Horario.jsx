import { CalendarDays, ChevronLeft, ChevronRight, Clock3 } from 'lucide-react'
import { horas } from '../../data/demo'
import { formato, sumar, reloj, vigente } from '../../reservas/disponibilidad'

export default function Horario({ hoy, fecha, hora, elegir, ahora }) {
  const limite = sumar(hoy, 30)
  let inicio = hoy
  while (sumar(inicio, 4) < fecha) inicio = sumar(inicio, 5)
  if (sumar(inicio, 4) > limite) inicio = sumar(limite, -4)
  const dias = Array.from({ length: 5 }, (_, i) => sumar(inicio, i))
  const dia = (d) => elegir(d, vigente(d, hora, ahora) ? hora : ahora.getHours())
  return (
    <>
      <div className="flex justify-between items-center">
        <h2>
          <CalendarDays />
          Fecha
        </h2>
        <div className="flex gap-1 items-center mes">
          <button
            className="icono"
            disabled={inicio === hoy}
            onClick={() => dia(sumar(inicio, -1))}
            aria-label="Días anteriores"
          >
            <ChevronLeft />
          </button>
          <span>{formato(fecha, { month: 'long', year: 'numeric' }).replace(' de ', ' ')}</span>
          <button
            className="icono"
            disabled={dias[4] === limite}
            onClick={() => dia(sumar(inicio, 5))}
            aria-label="Días siguientes"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="dias grid grid-cols-5 gap-2" role="group" aria-label="Día de reserva">
        {dias.map((d) => (
          <button
            key={d}
            className="opcion"
            aria-label={formato(d)}
            aria-pressed={fecha === d}
            onClick={() => dia(d)}
          >
            <span>{d === hoy ? 'Hoy' : formato(d, { weekday: 'short' }).replace('.', '')}</span>
            <b>{d.slice(-2)}</b>
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <h2>
          <Clock3 />
          Hora de inicio
        </h2>
        <span className="text-sm text-suave">60 min</span>
      </div>
      <div className="horas grid grid-cols-4 gap-2" role="group" aria-label="Hora de inicio">
        {horas.map((h) => (
          <button
            className="opcion"
            key={h}
            aria-pressed={h === hora}
            disabled={!vigente(fecha, h, ahora)}
            onClick={() => elegir(fecha, h)}
          >
            {reloj(h)}
          </button>
        ))}
      </div>
    </>
  )
}
