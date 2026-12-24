import { useState, useEffect } from 'react'
import { NavLink, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, Ticket, CalendarCheck } from 'lucide-react'
import Canchas from './pages/Canchas'
import Administracion from './pages/Administracion'
import { useReservas } from './reservas/useReservas'
import { diaLocal, inicial } from './reservas/disponibilidad'
import Turno from './components/comunes/Turno'
import Modal from './components/comunes/Modal'
import logo from './assets/sport3.png'

export default function App() {
  const store = useReservas()
  const [seleccion, cambiar] = useState(() => inicial(store.db.config))
  const [historial, mostrar] = useState(false)
  const ruta = useLocation()
  useEffect(() => {
    document.title =
      (ruta.pathname === '/admin' ? 'Administración' : 'Reserva tu cancha') + ' · SPORT 3'
    mostrar(false)
  }, [ruta.pathname])
  const props = { ...store, hoy: diaLocal(new Date(store.ahora)), seleccion, cambiar }
  const mias = store.db.reservas.filter((r) => r.origen === 'cliente')
  return (
    <>
      <header className="principal">
        <div className="contenedor barra">
          <NavLink to="/" className="marca" aria-label="SPORT 3, inicio">
            <img src={logo} alt="SPORT 3" />
          </NavLink>
          <nav aria-label="Principal">
            <NavLink to="/" end>
              <CalendarCheck />
              Reservar cancha
            </NavLink>
            <button onClick={() => mostrar(true)}>
              <Ticket />
              Mis reservas{mias.length > 0 && <b>{mias.length}</b>}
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
          {!mias.length ? (
            <div className="text-center py-6">
              <CalendarCheck className="mx-auto mb-4 naranja" size={36} />
              <p>Aún no tienes reservas en este navegador.</p>
              <NavLink to="/" className="accion mt-6" onClick={() => mostrar(false)}>
                Ver canchas
              </NavLink>
            </div>
          ) : (
            mias.map((r) => <Turno r={r} key={r.id} ahora={store.ahora} />)
          )}
        </Modal>
      )}
    </>
  )
}
