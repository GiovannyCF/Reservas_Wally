import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, Navigate, useLocation } from 'react-router-dom'
import { CalendarCheck, LayoutDashboard, Ticket, Volleyball } from 'lucide-react'
import Canchas from './pages/Canchas'
import Administracion from './pages/Administracion'
import { useReservas } from './reservas/useReservas'
import { diaLocal, inicial } from './reservas/disponibilidad'
import Modal from './components/comunes/Modal'
import Turno from './components/comunes/Turno'
import logo from './assets/wally.svg?inline'

export default function App() {
  const store = useReservas()
  const [ahora, setAhora] = useState(() => new Date())
  const [seleccion, cambiar] = useState(() => inicial())
  const [historial, mostrar] = useState(false)
  const ruta = useLocation()
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    document.title =
      (ruta.pathname === '/admin' ? 'Administración' : 'Reserva tu cancha') + ' · Sport Wally'
  }, [ruta.pathname])
  const props = { store, ahora, hoy: diaLocal(ahora), seleccion, cambiar }
  return (
    <>
      <header>
        <div className="contenedor barra">
          <NavLink to="/" className="marca" aria-label="Sport Wally, inicio">
            <img src={logo} alt="" />
            Sport<span>Wally</span>
          </NavLink>
          <nav aria-label="Navegación principal">
            <NavLink to="/" end>
              <Volleyball />
              Canchas
            </NavLink>
            <button onClick={() => mostrar(true)}>
              <Ticket />
              Mis reservas{store.datos.length > 0 && <b>{store.datos.length}</b>}
            </button>
          </nav>
          <NavLink to="/admin" className="admin-link">
            <LayoutDashboard />
            Administración
          </NavLink>
        </div>
      </header>
      <main className="contenedor">
        {store.error && <p role="alert">{store.error}</p>}
        <Routes>
          <Route path="/" element={<Canchas {...props} />} />
          <Route path="/admin" element={<Administracion {...props} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {historial && (
        <Modal titulo="Mis reservas" cerrar={() => mostrar(false)}>
          {store.datos.length === 0 ? (
            <div className="text-center py-6">
              <CalendarCheck className="mx-auto mb-4 text-lima" size={36} />
              <p>Aún no tienes reservas en este navegador.</p>
              <NavLink to="/" className="accion mt-6" onClick={() => mostrar(false)}>
                Ver canchas
              </NavLink>
            </div>
          ) : (
            store.datos.map((d, i) => (
              <article key={i} className="mb-5">
                <Turno dato={d} />
                <p className="mt-2 break-words">
                  {d.nombre} · Seña simulada de Bs {d.sena}
                </p>
              </article>
            ))
          )}
        </Modal>
      )}
    </>
  )
}
