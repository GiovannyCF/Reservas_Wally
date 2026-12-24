import { useLayoutEffect, useRef, useState } from 'react'
import { Check, LockKeyhole, Maximize2, Minimize2 } from 'lucide-react'
import { centros, proyectar, pintar } from './escena'
import { canchas } from '../../data/demo'
import Modal from '../comunes/Modal'

function Plano({ libres, elegida, elegir, actual, ampliar, grande }) {
  const frente = useRef(null)
  const fondo = useRef(null)
  const disponibles = libres.join(',')
  useLayoutEffect(() => {
    const canvas = frente.current
    const anterior = fondo.current
    if (canvas.width === 1920) {
      anterior.width = canvas.width
      anterior.height = canvas.height
      anterior.getContext('2d').drawImage(canvas, 0, 0)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 370, easing: 'ease-out' })
    }
    pintar(
      canvas,
      canchas.filter((id) => !libres.includes(id)),
      elegida,
    )
  }, [disponibles, elegida])
  return (
    <div className="plano">
      <canvas ref={fondo} aria-hidden="true" />
      <canvas ref={frente} aria-hidden="true" />
      {centros.map(([x, y], i) => {
        const id = i + 1,
          libre = libres.includes(id),
          seleccion = elegida === id
        const [a, b] = proyectar(x, y)
        const estado = libre ? 'Disponible' : actual ? 'Ocupada' : 'Reservada'
        return (
          <button
            key={id}
            disabled={!libre}
            aria-label={'Cancha ' + id + ' · ' + estado}
            aria-pressed={seleccion}
            className="zona"
            onClick={() => elegir(id)}
            style={{ left: a / 9.6 + '%', top: b / 6.5 + '%' }}
          >
            <span className="rotulo">
              {seleccion ? (
                <Check size={15} strokeWidth={3} />
              ) : libre ? (
                <i />
              ) : (
                <LockKeyhole size={13} />
              )}
              Cancha {id}
            </span>
          </button>
        )
      })}
      <button
        type="button"
        onClick={ampliar}
        className="ampliar icono"
        aria-label={grande ? 'Cerrar mapa' : 'Ampliar mapa'}
      >
        {grande ? <Minimize2 /> : <Maximize2 />}
      </button>
    </div>
  )
}
export default function Mapa(props) {
  const [grande, setGrande] = useState(false)
  return (
    <>
      <Plano {...props} ampliar={() => setGrande(true)} />
      {grande && (
        <Modal titulo="Selecciona una cancha" amplio cerrar={() => setGrande(false)}>
          <div className="zoom">
            <Plano
              {...props}
              grande
              ampliar={() => setGrande(false)}
              elegir={(id) => {
                props.elegir(id)
                setGrande(false)
              }}
            />
          </div>
        </Modal>
      )}
    </>
  )
}
