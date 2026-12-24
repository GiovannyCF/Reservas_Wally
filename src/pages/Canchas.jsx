import { useState } from 'react'
import { ArrowRight, Check, LockKeyhole, MapPin, Volleyball } from 'lucide-react'
import Mapa from '../components/mapa/Mapa'
import Horario from '../components/reserva/Horario'
import Reserva from '../components/reserva/Reserva'
import { precio } from '../data/demo'
import { libres, vigente, inicial, reloj } from '../reservas/disponibilidad'

export default function Canchas({ store, ahora, hoy, seleccion, cambiar }) {
  const [reserva, abrir] = useState(null)
  const { fecha, hora, cancha } = vigente(seleccion.fecha, seleccion.hora, ahora)
    ? seleccion
    : inicial(ahora)
  const disponibles = libres(store.datos, fecha, hora)
  const actual = hoy === fecha && hora === ahora.getHours()
  const elegida = disponibles.includes(cancha) ? cancha : disponibles[0]
  function elegir(f, h, c = elegida) {
    cambiar({ fecha: f, hora: h, cancha: c })
  }
  return (
    <>
      <div className="cabecera">
        <div>
          <h1>Reserva tu cancha</h1>
          <p>Elige la fecha, la hora y una cancha disponible en el mapa.</p>
        </div>
        <span className="ubicacion">
          <MapPin />
          Complejo Sport Wally
        </span>
      </div>
      <div className="reserva-grid">
        <section aria-label="Mapa de canchas" className="mapa">
          <Mapa
            libres={disponibles}
            elegida={elegida}
            elegir={(id) => elegir(fecha, hora, id)}
            actual={actual}
          />
          <div className="leyenda">
            <span>
              <i />
              Disponible
            </span>
            <span>
              <LockKeyhole />
              {actual ? 'Ocupada' : 'Reservada'}
            </span>
            <span>
              <Check />
              Seleccionada
            </span>
            <strong aria-live="polite">{disponibles.length} de 4 libres</strong>
          </div>
        </section>
        <section aria-label="Detalles del turno" className="panel">
          <Horario {...{ hoy, fecha, hora, ahora, elegir }} />
          <div className="resumen flex items-center justify-between gap-2" aria-live="polite">
            <div>
              <strong className="flex gap-2 items-center">
                <Volleyball />
                {elegida ? 'Cancha ' + elegida : 'Sin disponibilidad'}
              </strong>
              <span>
                {reloj(hora)} – {reloj(hora + 1)}
              </span>
            </div>
            <b>Bs {precio}</b>
          </div>
          <button
            className="accion"
            disabled={!elegida || !!store.error}
            onClick={() => abrir({ fecha, hora, cancha: elegida })}
          >
            {elegida ? 'Reservar cancha' : 'Turno completo'}
            <ArrowRight />
          </button>
        </section>
      </div>
      {reserva && <Reserva dato={reserva} registrar={store.registrar} cerrar={() => abrir(null)} />}
    </>
  )
}
