import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Modal({ titulo, cerrar, children, amplio = false }) {
  const ref = useRef()
  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      className={amplio ? 'amplio' : ''}
      onCancel={(e) => {
        e.preventDefault()
        cerrar()
      }}
      onClick={(e) => {
        if (e.target === ref.current) cerrar()
      }}
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2>{titulo}</h2>
          <button className="icono" aria-label="Cerrar" onClick={cerrar}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
