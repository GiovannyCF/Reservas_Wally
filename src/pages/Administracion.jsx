import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import Modal from '../components/comunes/Modal'
import Agenda from '../components/administracion/Agenda'

export default function Administracion({ store, seleccion }) {
  const [fecha, cambiar] = useState(seleccion.fecha)
  const [confirmar, preguntar] = useState(false)
  return (
    <>
      <div className="cabecera">
        <div>
          <h1>Agenda de reservas</h1>
          <p>Administración de Sport Wally · Datos de demostración</p>
        </div>
        <button className="secundario" onClick={() => preguntar(true)}>
          <RotateCcw />
          Reiniciar demo
        </button>
      </div>
      <Agenda fecha={fecha} cambiar={cambiar} datos={store.datos} />
      {confirmar && (
        <Modal titulo="¿Reiniciar la demo?" cerrar={() => preguntar(false)}>
          <p>
            Se borrarán las reservas que creaste en este navegador. Se conservarán los turnos de
            ejemplo.
          </p>
          <div className="mt-6 flex gap-2">
            <button className="secundario w-full" onClick={() => preguntar(false)}>
              Cancelar
            </button>
            <button
              className="accion"
              onClick={() => {
                store.reset()
                preguntar(false)
              }}
            >
              Sí, reiniciar
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
