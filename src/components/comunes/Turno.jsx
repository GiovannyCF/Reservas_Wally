import { CalendarDays, Clock3, Volleyball } from 'lucide-react'
import { formato, reloj } from '../../reservas/disponibilidad'

export default function Turno({ dato }) {
  return (
    <div className="detalle">
      <strong>
        <Volleyball />
        Cancha {dato.cancha}
      </strong>
      <span>
        <CalendarDays />
        {formato(dato.fecha, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </span>
      <span>
        <Clock3 />
        {reloj(dato.hora)} – {reloj(dato.hora + 1)}
      </span>
    </div>
  )
}
