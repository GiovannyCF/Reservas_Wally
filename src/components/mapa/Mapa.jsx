import { Component, lazy, Suspense, useState, useEffect } from 'react'
import {
  ArrowLeft,
  Volleyball,
  LockKeyhole,
  Check,
  Clock3,
  Maximize,
  Minimize,
  Wrench,
} from 'lucide-react'
import { canchas } from '../../data/canchas'
import { etiquetas, monto, reloj, formato, duracionTexto } from '../../reservas/disponibilidad'
import plano from '../../assets/plano.png'
const Complejo = lazy(() => import('./escena3d/Complejo'))

class Proteccion extends Component {
  state = { fallo: false }
  static getDerivedStateFromError() {
    return { fallo: true }
  }
  componentDidCatch() {
    this.props.fallo()
  }
  render() {
    return this.state.fallo ? this.props.alternativa : this.props.children
  }
}
function admite3D() {
  try {
    const g = document.createElement('canvas').getContext('webgl2')
    g?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!g
  } catch {
    return false
  }
}
export function Balon({ futbol = true }) {
  return futbol ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7.8 16 11l-1.5 4.7h-5L8 11z" fill="currentColor" />
      <path d="M12 8V4l-3-1m3 1 3-1m1 8 4-1 1-3m-1 3 2 3M8 11l-4-1-1-3m1 3-2 3m7 2-2 4 2 2m-2-2-3-1m11-3 2 4-2 2m2-2 3-1" />
    </svg>
  ) : (
    <Volleyball size={18} />
  )
}
export function Estado({ tipo }) {
  if (tipo === 'libre') return <i className="verde" />
  if (tipo === 'seleccion') return <Check size={14} />
  if (tipo === 'pendiente') return <Clock3 size={13} />
  if (tipo === 'mantenimiento') return <Wrench size={13} />
  return <LockKeyhole size={13} />
}
export default function Mapa({
  estados,
  elegida,
  filtro,
  filtrar,
  seleccionar,
  precios,
  foco,
  ver,
  turno,
}) {
  const [hover, setHover] = useState(null)
  const [grande, ampliar] = useState(false)
  const [webgl, habilitar] = useState(admite3D)
  const [reducido] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const campo = canchas.find((c) => c.id === elegida)
  useEffect(() => {
    const salir = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
        if (grande) ampliar(false)
        else ver(false)
      }
    }
    document.addEventListener('keydown', salir)
    return () => document.removeEventListener('keydown', salir)
  }, [grande, ver])
  useEffect(() => {
    if (!grande) return
    const otros = document.querySelectorAll('.principal,.cabecera,.panel')
    otros.forEach((el) => (el.inert = true))
    return () => otros.forEach((el) => (el.inert = false))
  }, [grande])
  const alternativo = (
    <div className="alternativo">
      <img src={plano} alt="Distribución de las canchas de SPORT 3" />
      {canchas.map((c) => (
        <div
          key={c.id}
          className={estados[c.id] + (hover === c.id ? ' iluminada' : '')}
          style={{ ...pos(c), width: c.w / 1.254 + '%', height: c.d / 1.254 + '%' }}
        />
      ))}
    </div>
  )
  const detalle = webgl && foco && campo
  function pos(c) {
    return { left: c.x / 1.254 + 50 + '%', top: c.z / 1.254 + 50 + '%' }
  }
  return (
    <section aria-label="Mapa del complejo" className={'mapa ' + (grande ? 'grande' : '')}>
      <div className="barra-mapa">
        {detalle ? (
          <button className="volver" onClick={() => ver(false)}>
            <ArrowLeft size={17} />
            Volver al mapa
          </button>
        ) : (
          <div className="filtros" role="group" aria-label="Filtrar por deporte">
            {['Todas', 'Fútbol', 'Wally'].map((s, i) => (
              <button
                key={s}
                aria-pressed={filtro === i}
                onClick={() => {
                  filtrar(i)
                  ver(false)
                }}
              >
                {i > 0 && <Balon futbol={i === 1} />}
                {s}
              </button>
            ))}
          </div>
        )}
        <button
          className="icono"
          aria-label={grande ? 'Reducir mapa' : 'Ampliar mapa'}
          onClick={() => ampliar(!grande)}
        >
          {grande ? <Minimize /> : <Maximize />}
        </button>
      </div>
      <p className="turno-mapa">
        {formato(turno.fecha, { weekday: 'short', day: 'numeric', month: 'short' })} ·{' '}
        {duracionTexto(turno)}
      </p>
      <div className="escena" onPointerLeave={() => setHover(null)}>
        <div
          className="lienzo"
          aria-hidden="true"
          style={{ backgroundImage: 'url(' + plano + ')', backgroundSize: '100% 100%' }}
        >
          {webgl ? (
            <Proteccion
              alternativa={alternativo}
              fallo={() => {
                habilitar(false)
                ver(false)
              }}
            >
              <Suspense fallback={alternativo}>
                <Complejo
                  {...{ estados, elegida, hover, foco, reducido }}
                  fallo={() => {
                    habilitar(false)
                    ver(false)
                  }}
                />
              </Suspense>
            </Proteccion>
          ) : (
            alternativo
          )}
        </div>
        {!detalle &&
          canchas.map((c) => {
            const estado = estados[c.id],
              libre = estado === 'libre',
              seleccion = elegida === c.id
            const oculta = filtro > 0 && c.futbol !== (filtro === 1)
            const nombre = c.nombre + ' · ' + etiquetas[estado]
            return (
              <button
                key={c.id}
                className={
                  'zona ' + estado + (oculta ? ' atenuada' : '') + (c.futbol ? '' : ' wally')
                }
                style={{ ...pos(c), width: c.w / 1.254 + '%', height: c.d / 1.254 + '%' }}
                aria-pressed={seleccion}
                aria-label={nombre}
                aria-disabled={!libre}
                disabled={oculta}
                onFocus={() => setHover(c.id)}
                onBlur={() => setHover(null)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHover(c.id)
                }}
                onPointerLeave={() => setHover(null)}
                onClick={() => {
                  if (libre) {
                    setHover(null)
                    seleccionar(c.id)
                  }
                }}
              >
                <span className="marcador">
                  <Estado tipo={seleccion ? 'seleccion' : estado} />
                  {c.nombre}
                </span>
                {hover === c.id && (
                  <span className="ficha">
                    {etiquetas[estado]} · {libre ? monto(precios[c.id]) : reloj(turno.hora)}
                  </span>
                )}
              </button>
            )
          })}
        {detalle && (
          <div className="detalle-rotulo">
            <strong>{campo.nombre}</strong> · {campo.futbol ? 'Fútbol 5' : 'Techada'} ·{' '}
            {monto(precios[elegida])}
          </div>
        )}
      </div>
      <div className="leyenda">
        {detalle ? (
          <span>
            <i className="verde" />
            Vista previa · {reloj(turno.hora)}
          </span>
        ) : (
          <>
            <span>
              <Estado tipo="libre" />
              Disponible
            </span>
            <span>
              <Estado tipo="reservada" />
              Reservada
            </span>
            <span className="naranja">
              <Estado tipo="seleccion" />
              Seleccionada
            </span>
            {Object.values(estados).includes('mantenimiento') && (
              <span>
                <Wrench size={14} />
                Mantenimiento
              </span>
            )}
            {Object.values(estados).includes('pendiente') && (
              <span>
                <Clock3 size={14} />
                En revisión
              </span>
            )}
          </>
        )}
        {grande && <button onClick={() => ampliar(false)}>Cerrar</button>}
      </div>
    </section>
  )
}
