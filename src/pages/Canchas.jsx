import { useState, useEffect } from 'react'
import { ArrowRight, MapPin, CalendarDays } from 'lucide-react'
import { canchas, cancha } from '../data/canchas'
import {
  horario,
  monto,
  duracionTexto,
  estadosMapa,
  totalTurno,
  inicial,
  vigente,
  etiquetas,
} from '../reservas/disponibilidad'
import Mapa, { Balon } from '../components/mapa/Mapa'
import Reserva from '../components/reserva/Reserva'
import Horario from '../components/reserva/Horario'

export default function Canchas({ db, ahora, hoy, seleccion, cambiar, hacer }) {
  const [filtro, filtrar] = useState(0)
  const [foco, ver] = useState(false)
  const [turno, abrir] = useState(null)
  const { config } = db
  const hs = horario(config)
  const t =
    vigente(seleccion.fecha, seleccion.hora, ahora) &&
    hs.includes(seleccion.hora + seleccion.duracion - 1) &&
    hs.includes(seleccion.hora)
      ? seleccion
      : inicial(config, ahora)
  const estados = estadosMapa(db, t, ahora)
  const lista = canchas.filter((c) => !filtro || c.futbol === (filtro === 1))
  const libres = lista.filter((c) => estados[c.id] === 'libre')
  const elegida = (libres.find((c) => c.id === t.idCancha) || libres[0])?.id
  const precios = Object.fromEntries(
    canchas.map((c) => [c.id, totalTurno(config, { ...t, idCancha: c.id })]),
  )
  function seleccionar(id) {
    cambiar({ ...t, idCancha: id })
    ver(true)
  }
  function actualizar(d) {
    ver(false)
    cambiar({ ...d, idCancha: elegida })
  }
  useEffect(() => {
    if (!elegida || elegida !== seleccion.idCancha) ver(false)
  }, [elegida, seleccion.idCancha])
  return (
    <>
      <div className="cabecera">
        <div>
          <h1>Reserva tu cancha</h1>
          <p>Elige fecha, horario y una cancha disponible en el mapa.</p>
        </div>
        <span className="ubicacion">
          <MapPin size={17} />
          Miraflores, Tarija
        </span>
      </div>
      <div className="reserva-grid">
        <Mapa
          {...{ estados, elegida, filtro, filtrar, seleccionar, precios, foco, ver }}
          turno={t}
        />
        <section className="panel">
          <h2>
            <CalendarDays />
            Tu reserva
          </h2>
          <Horario {...{ hoy, ahora, t, config }} cambiar={actualizar} />
          <div className="resumen fila" aria-live="polite">
            {elegida ? (
              <>
                <div>
                  <label className="cancha-select">
                    <Balon futbol={cancha(elegida).futbol} />
                    <select
                      aria-label="Cancha"
                      value={elegida}
                      onChange={(e) => seleccionar(e.target.value)}
                    >
                      {lista.map((c) => (
                        <option key={c.id} value={c.id} disabled={estados[c.id] !== 'libre'}>
                          {c.nombre}
                          {estados[c.id] !== 'libre' ? ' · ' + etiquetas[estados[c.id]] : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                  <small>{duracionTexto(t)}</small>
                </div>
                <b>{monto(precios[elegida])}</b>
              </>
            ) : (
              <span>Sin canchas libres. Prueba otro horario o una duración menor.</span>
            )}
          </div>
          <button
            className="accion"
            disabled={!elegida}
            onClick={() => abrir({ ...t, idCancha: elegida })}
          >
            Reservar cancha <ArrowRight />
          </button>
        </section>
      </div>
      {turno && <Reserva {...{ db, ahora, hacer }} turno={turno} cerrar={() => abrir(null)} />}
    </>
  )
}
