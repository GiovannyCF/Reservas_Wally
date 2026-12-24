import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck, Info } from 'lucide-react'
import Modal from '../comunes/Modal'
import Turno from '../comunes/Turno'
import { anticipo, precio } from '../../data/demo'

export default function Reserva({ dato, registrar, cerrar }) {
  const [nombre, setNombre] = useState('')
  const [paso, avanzar] = useState(0)
  const [error, avisar] = useState('')
  function enviar(event) {
    event.preventDefault()
    if (!nombre.trim()) {
      avisar('Ingresa un nombre para continuar.')
      return
    }
    avisar('')
    if (paso === 0) {
      avanzar(1)
      return
    }
    try {
      registrar({ ...dato, nombre })
      avanzar(2)
    } catch (e) {
      avisar(e.message)
    }
  }
  return (
    <Modal titulo={['Tu reserva', 'Simular pago', 'Reserva confirmada'][paso]} cerrar={cerrar}>
      {paso === 2 && (
        <p className="flex gap-2 items-center mb-4 text-lima break-all">
          <CircleCheck />
          Turno a nombre de {nombre.trim()}
        </p>
      )}
      <Turno dato={dato} />
      {paso === 2 ? (
        <div aria-live="polite">
          <p className="my-5">
            Se registró una seña simulada de Bs {anticipo}. Quedan Bs {precio - anticipo} por pagar
            en cancha.
          </p>
          <button className="accion" onClick={cerrar}>
            Volver al mapa
          </button>
          <Link className="secundario mt-3 w-full" to="/admin">
            Ver en Administración <ArrowRight />
          </Link>
        </div>
      ) : (
        <form onSubmit={enviar}>
          {paso === 0 ? (
            <label className="block my-5 font-bold">
              Nombre para la reserva
              <input
                required
                maxLength={48}
                autoComplete="off"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Alex Flores"
                autoFocus
              />
            </label>
          ) : (
            <p className="my-4 break-all">
              A nombre de <strong>{nombre}</strong>
            </p>
          )}
          <div className="flex justify-between mb-2">
            Precio por hora <strong>Bs {precio}</strong>
          </div>
          <div className="flex justify-between">
            Seña del 50 % <strong>Bs {anticipo}</strong>
          </div>
          <p className="nota my-5">
            <Info />
            Demo de pago. No se realizará ningún cobro.
          </p>
          {error && <p role="alert">{error}</p>}
          <button className="accion">
            {paso ? 'Confirmar pago simulado' : 'Continuar al pago'} <ArrowRight />
          </button>
          <button
            type="button"
            className="mt-3 secundario w-full"
            onClick={() => {
              if (paso) {
                avanzar(0)
                avisar('')
              } else cerrar()
            }}
          >
            {paso ? 'Volver' : 'Cancelar'}
          </button>
        </form>
      )}
    </Modal>
  )
}
