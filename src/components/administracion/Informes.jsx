import { suma, monto, reloj, sumar, dos } from '../../reservas/disponibilidad'
import { saldo } from '../../reservas/motor'
import { cancha } from '../../data/canchas'
export function Resumen({ confirmadas, ocupadas, lista, caja, db }) {
  const capacidad = suma(
    lista.map((c) => {
      const p = db.config.canchas[c.id]
      return p.abierto ? p.fin - p.inicio : 0
    }),
  )
  const usados = suma(
    confirmadas.map((r) => {
      const p = db.config.canchas[r.idCancha]
      return p.abierto
        ? Math.max(0, Math.min(r.hora + r.duracion, p.fin) - Math.max(r.hora, p.inicio))
        : 0
    }),
  )
  return (
    <section className="metricas bloque">
      {Object.entries({
        'Caja neta': monto(suma(caja.map((c) => c.valor))),
        'Saldo de turnos': monto(suma(confirmadas.map(saldo))),
        Confirmadas: confirmadas.length,
        'En revisión': ocupadas.length - confirmadas.length,
        Ocupación: capacidad ? Math.round((usados * 100) / capacidad) + ' %' : '—',
      }).map(([k, n]) => (
        <div key={k}>
          <small>{k}</small>
          <strong>{n}</strong>
        </div>
      ))}
    </section>
  )
}
export function Caja({ caja }) {
  return (
    <div className="bloque tabla">
      <table>
        <thead>
          <tr>
            <th>Hora</th>
            <th>Movimiento</th>
            <th>Cancha</th>
            <th>Cliente</th>
            <th>Importe</th>
          </tr>
        </thead>
        <tbody>
          {[...caja]
            .sort((a, b) => b.momento - a.momento)
            .map((c, i) => {
              const fecha = new Date(c.momento)
              return (
                <tr key={i}>
                  <td>
                    {dos(fecha.getHours())}:{dos(fecha.getMinutes())}
                  </td>
                  <td>{c.tipo}</td>
                  <td>{cancha(c.cancha).nombre}</td>
                  <td>{c.nombre}</td>
                  <td className={c.valor > 0 ? 'exito' : 'error'}>{monto(c.valor)}</td>
                </tr>
              )
            })}
        </tbody>
      </table>
      {!caja.length && <p className="vacio">Sin movimientos en esta fecha.</p>}
    </div>
  )
}
function Barras({ titulo, valores, dinero }) {
  const mayor = Math.max(1, ...valores.map((v) => Math.abs(v[1])))
  return (
    <section className="bloque grafico">
      <h2>{titulo}</h2>
      {valores.map(([label, n]) => (
        <div key={label}>
          <span>{label}</span>
          <div className="pista">
            <div
              style={{
                width: (Math.abs(n) * 100) / mayor + '%',
                background: n < 0 ? '#ef4444' : undefined,
              }}
            />
          </div>
          <b>{dinero ? monto(n) : n}</b>
        </div>
      ))}
    </section>
  )
}
export function Estadisticas({ db, fecha, turnos, confirmadas, lista }) {
  const dias = Array.from({ length: 7 }, (_, i) => sumar(fecha, i - 6))
  return (
    <div className="dos-columnas">
      <Barras
        titulo="Caja neta · 7 días"
        dinero
        valores={dias.map((d) => [
          d.slice(5).split('-').reverse().join('/'),
          suma(
            db.caja
              .filter((c) => c.fecha === d && lista.some((l) => l.id === c.cancha))
              .map((c) => c.valor),
          ),
        ])}
      />
      <Barras
        titulo="Canchas reservadas por hora"
        valores={turnos.map((h) => [
          reloj(h),
          confirmadas.filter((r) => r.hora <= h && h < r.hora + r.duracion).length,
        ])}
      />
    </div>
  )
}
