import { useState, useEffect } from 'react'
import { leer, clave, ejecutar } from './almacenamiento'
import { semilla } from './motor'

function cargar() {
  try {
    return { db: leer() }
  } catch {
    return {
      db: semilla(),
      error:
        'No se pudo leer el almacenamiento local. Para guardar cambios, habilita el almacenamiento o reinicia la demo.',
    }
  }
}
export function useReservas() {
  const [state, set] = useState(cargar)
  const [ahora, tick] = useState(Date.now)
  useEffect(() => {
    const actualizar = () => tick(Date.now())
    const sync = (e) => {
      if (e.key === clave || !e.key) set(cargar())
    }
    const timer = setInterval(
      actualizar,
      state.db.reservas.some((r) => r.estado === 'pendiente') ? 1000 : 15000,
    )
    document.addEventListener('visibilitychange', actualizar)
    window.addEventListener('storage', sync)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', actualizar)
      window.removeEventListener('storage', sync)
    }
  }, [state.db])
  function hacer(accion) {
    try {
      const db = ejecutar(accion, state.db.revision)
      set({ db })
      tick(Date.now())
      return db
    } catch (e) {
      if (state.error && accion.tipo === 'reiniciar') {
        try {
          localStorage.removeItem(clave)
          const db = leer()
          set({ db })
          return db
        } catch {}
      }
      if (!state.error) set(cargar())
      if (e instanceof DOMException || state.error)
        throw Error('No se pudo guardar. Permite el almacenamiento local o reinicia la demo.')
      throw e
    }
  }
  return { ...state, hacer, ahora }
}
