import { useState, useEffect } from 'react'
import { leer, guardar, reiniciar, clave } from './almacenamiento.js'

function cargar() {
  try {
    return { datos: leer() }
  } catch {
    return {
      datos: [],
      error:
        'No se pudieron leer las reservas. Habilita el almacenamiento local o reinicia la demo en Administración.',
    }
  }
}
export function useReservas() {
  const [estado, setEstado] = useState(cargar)
  useEffect(() => {
    const sincronizar = (e) => {
      if (!e.key || e.key === clave) setEstado(cargar())
    }
    window.addEventListener('storage', sincronizar)
    return () => window.removeEventListener('storage', sincronizar)
  }, [])
  function registrar(dato) {
    try {
      setEstado({ datos: guardar(dato) })
    } catch (e) {
      setEstado(cargar())
      throw e instanceof DOMException
        ? new Error('No se pudo guardar. Comprueba el almacenamiento del navegador.')
        : e
    }
  }
  function reset() {
    try {
      reiniciar()
      setEstado({ datos: [] })
    } catch {
      setEstado({ ...estado, error: 'Habilita el almacenamiento del navegador para reiniciar.' })
    }
  }
  return { ...estado, registrar, reset }
}
