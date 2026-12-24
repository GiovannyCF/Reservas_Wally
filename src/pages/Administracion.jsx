import { useState } from 'react'
import {
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Plus,
  LayoutDashboard,
  CalendarDays,
  Settings2,
  Wallet,
  ChartColumn,
  Ticket,
} from 'lucide-react'
import { canchas } from '../data/canchas'
import { activo, horario, sumar, inicial } from '../reservas/disponibilidad'
import { Resumen, Caja, Estadisticas } from '../components/administracion/Informes'
import { Agenda, Reservas } from '../components/administracion/Agenda'
import Editor from '../components/administracion/Editor'
import Configuracion from '../components/administracion/Configuracion'
import Modal from '../components/comunes/Modal'
import { Balon } from '../components/mapa/Mapa'

const secciones = [
  ['Resumen', LayoutDashboard],
  ['Agenda', CalendarDays],
  ['Reservas', Ticket],
  ['Caja', Wallet],
  ['Estadísticas', ChartColumn],
  ['Configuración', Settings2],
]
export default function Administracion({ seleccion, db, hacer, hoy, ahora, cambiar }) {
  const [vista, ver] = useState('Reservas')
  const [fecha, dia] = useState(seleccion.fecha)
  const [deporte, elegirDeporte] = useState('Todas')
  const [filtro, filtrar] = useState('')
  const [accion, abrir] = useState(null)
  const [error, setError] = useState('')
  const opciones = canchas.filter((c) => deporte === 'Todas' || c.futbol === (deporte === 'Fútbol'))
  const lista = opciones.filter((c) => !filtro || c.id === filtro)
  const visibles = new Set(lista.map((c) => c.id))
  function cambiarDeporte(nombre) {
    elegirDeporte(nombre)
    filtrar('')
  }
  const turnos = horario(db.config)
  const filas = db.reservas
    .filter((r) => r.fecha === fecha && visibles.has(r.idCancha))
    .sort((a, b) => Number(a.origen === 'demo') - Number(b.origen === 'demo') || a.hora - b.hora)
  const ocupadas = filas.filter((r) => activo(r, ahora))
  const confirmadas = ocupadas.filter((r) => r.estado === 'confirmada')
  const caja = db.caja.filter((c) => c.fecha === fecha && visibles.has(c.cancha))
  const datos = { confirmadas, ocupadas, lista, caja, fecha, turnos, db }
  function guardar(a) {
    const nuevo = hacer(a)
    if (a.tipo === 'crear' || a.tipo === 'editar') {
      dia(a.dato.fecha)
      if (!visibles.has(a.dato.idCancha)) cambiarDeporte('Todas')
      ver('Reservas')
    }
    return nuevo
  }
  return (
    <>
      <div className="cabecera">
        <div>
          <h1>Administración</h1>
          <p>SPORT 3 · Panel de demostración</p>
        </div>
        <button className="secundario" onClick={() => abrir({ tipo: 'reset' })}>
          <RotateCcw />
          Reiniciar demo
        </button>
      </div>
      <div className="secciones" role="group" aria-label="Secciones de administración">
        {secciones.map(([nombre, Icon]) => (
          <button key={nombre} aria-pressed={vista === nombre} onClick={() => ver(nombre)}>
            <Icon size={17} />
            {nombre}
          </button>
        ))}
      </div>
      {vista === 'Configuración' ? (
        <Configuracion db={db} hacer={hacer} />
      ) : (
        <>
          <div className="herramientas">
            <div className="flex items-center gap-1">
              <button
                className="icono"
                aria-label="Día anterior"
                onClick={() => dia(sumar(fecha, -1))}
              >
                <ChevronLeft />
              </button>
              <input
                aria-label="Fecha de agenda"
                type="date"
                value={fecha}
                onChange={(e) => e.target.value && dia(e.target.value)}
              />
              <button
                className="icono"
                aria-label="Día siguiente"
                onClick={() => dia(sumar(fecha, 1))}
              >
                <ChevronRight />
              </button>
            </div>
            <button className="mini" onClick={() => dia(hoy)}>
              Hoy
            </button>
            <div className="filtros" role="group" aria-label="Filtrar por deporte">
              {['Todas', 'Fútbol', 'Vóley'].map((nombre) => (
                <button
                  key={nombre}
                  aria-pressed={deporte === nombre}
                  onClick={() => cambiarDeporte(nombre)}
                >
                  {nombre !== 'Todas' && <Balon futbol={nombre === 'Fútbol'} />}
                  {nombre}
                </button>
              ))}
            </div>
            <select
              aria-label="Filtrar por cancha"
              value={filtro}
              onChange={(e) => filtrar(e.target.value)}
            >
              <option value="">
                {deporte === 'Todas'
                  ? 'Todas las canchas'
                  : deporte === 'Fútbol'
                    ? 'Todo Fútbol'
                    : 'Todo Wally'}
              </option>
              {opciones.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
            <button
              className="accion compacta"
              onClick={() =>
                abrir({
                  tipo: 'crear',
                  dato: {
                    fecha: fecha < hoy ? hoy : fecha,
                    hora: turnos.at(-1),
                    idCancha: lista[0].id,
                  },
                })
              }
            >
              <Plus />
              Nueva reserva
            </button>
          </div>
          <Resumen {...datos} />
          {vista === 'Agenda' && <Agenda {...datos} filas={ocupadas} abrir={abrir} ahora={ahora} />}
          {vista === 'Reservas' && <Reservas filas={filas} abrir={abrir} ahora={ahora} />}
          {vista === 'Caja' && (
            <>
              <p className="nota mb-4">
                Movimientos simulados por fecha de cobro o devolución. El saldo corresponde a la
                fecha del partido.
              </p>
              <Caja caja={caja} />
            </>
          )}
          {(vista === 'Estadísticas' || vista === 'Resumen') && <Estadisticas {...datos} />}
          {vista === 'Resumen' && (
            <>
              <h2 className="mt-6 mb-4">Solicitudes por revisar</h2>
              <Reservas
                filas={ocupadas.filter((r) => r.estado === 'pendiente')}
                abrir={abrir}
                ahora={ahora}
              />
            </>
          )}
        </>
      )}
      {accion?.tipo === 'reset' ? (
        <Modal titulo="¿Reiniciar la demo?" cerrar={() => abrir(null)}>
          <p>
            Se restablecerán tarifas, configuración, reservas y caja de SPORT 3 en este navegador.
          </p>
          {error && <p role="alert">{error}</p>}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button className="secundario" onClick={() => abrir(null)}>
              Cancelar
            </button>
            <button
              className="accion"
              onClick={() => {
                try {
                  const nuevo = hacer({ tipo: 'reiniciar' })
                  cambiar(inicial(nuevo.config))
                  dia(hoy)
                  cambiarDeporte('Todas')
                  abrir(null)
                  ver('Reservas')
                } catch (e) {
                  setError(e.message)
                }
              }}
            >
              Sí, reiniciar
            </button>
          </div>
        </Modal>
      ) : (
        accion && (
          <Editor {...{ accion, ahora, hoy, db }} hacer={guardar} cerrar={() => abrir(null)} />
        )
      )}
    </>
  )
}
