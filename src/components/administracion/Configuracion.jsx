import { useState } from 'react'
import { cancha, canchas } from '../../data/canchas'
import { modos } from '../../data/demo'
export default function Configuracion({ db, hacer }) {
  const [datos, set] = useState(db.config)
  const [error, avisar] = useState('')
  const [ok, guardar] = useState(false)
  const [aceptar, confirmar] = useState(false)
  const [id, ver] = useState('f1')
  const c = datos.canchas[id]
  function cambiar(p) {
    set({ ...datos, ...p })
    guardar(false)
    avisar('')
    confirmar(false)
  }
  function actualizar(p) {
    cambiar({ canchas: { ...datos.canchas, [id]: { ...c, ...p } } })
  }
  function enviar(e) {
    e.preventDefault()
    try {
      hacer({ tipo: 'config', dato: datos, aceptar })
      guardar(true)
      avisar('')
      confirmar(false)
    } catch (e) {
      avisar(e.message)
      confirmar(e.message.includes('afecta'))
    }
  }
  return (
    <form onSubmit={enviar} className="config">
      <div className="dos-columnas">
        <section className="bloque formulario">
          <h2>Reservas y pagos</h2>
          <label>
            Modalidad de pago
            <select value={datos.modo} onChange={(e) => cambiar({ modo: e.target.value })}>
              {Object.entries(modos).map(([key, val]) => (
                <option key={key} value={key}>
                  {val}
                </option>
              ))}
            </select>
          </label>
          <label>
            Confirmación
            <select
              value={datos.manual ? 'manual' : 'auto'}
              onChange={(e) => cambiar({ manual: e.target.value === 'manual' })}
            >
              <option value="auto">Automática</option>
              <option value="manual">Manual</option>
            </select>
          </label>
          <label>
            Bloqueo temporal en minutos
            <input
              type="number"
              required
              min={1}
              max={120}
              value={datos.minutos || ''}
              disabled={!datos.manual}
              onChange={(e) => cambiar({ minutos: +e.target.value })}
            />
          </label>
          <small>
            Los cambios se aplican a nuevas solicitudes. Las reservas anteriores conservan sus
            importes y plazos.
          </small>
        </section>
        <section className="bloque formulario">
          <h2>Horario y tarifas</h2>
          <label>
            Cancha a configurar
            <select value={id} onChange={(e) => ver(e.target.value)}>
              {canchas.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              checked={c.abierto}
              onChange={(e) => actualizar({ abierto: e.target.checked })}
            />
            {cancha(id).nombre} · {c.abierto ? 'Habilitada' : 'En mantenimiento'}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries({
              inicio: 'Apertura (h)',
              fin: 'Cierre (h)',
              tarde: 'Antes de 19 h (Bs)',
              noche: 'Desde 19 h (Bs)',
            }).map(([key, title]) => (
              <label key={key}>
                {title}
                <input
                  type="number"
                  min={key === 'inicio' ? 0 : 1}
                  max={key === 'fin' ? 24 : key === 'inicio' ? 23 : 9999}
                  required
                  value={c[key] ?? ''}
                  onChange={(e) =>
                    actualizar({ [key]: e.target.value === '' ? null : +e.target.value })
                  }
                />
              </label>
            ))}
          </div>
        </section>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-4 items-center justify-end mt-4">
        {ok && (
          <p role="status" className="exito">
            Configuración guardada
          </p>
        )}
        <button className="accion compacta">
          {aceptar ? 'Conservar reservas y aplicar' : 'Guardar configuración'}
        </button>
      </div>
    </form>
  )
}
