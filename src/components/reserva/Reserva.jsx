import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import QRCode from 'qrcode'
import Modal from '../comunes/Modal'
import Turno, { DatosTurno, Participantes } from '../comunes/Turno'
import { modos } from '../../data/demo'
import { precios, suma, monto, estado, etiquetas } from '../../reservas/disponibilidad'
import { anticipo } from '../../reservas/motor'

function QR({ total }) {
  const [url, set] = useState('')
  useEffect(() => {
    QRCode.toDataURL('SPORT 3 - DEMOSTRACION SIN VALOR DE PAGO - ' + monto(total), {
      width: 176,
      margin: 2,
    }).then(set)
  }, [total])
  return (
    <div className="text-center">
      {url && (
        <img className="mx-auto rounded-lg" src={url} alt="QR de demostración, no realiza cobros" />
      )}
      <small>QR de demostración</small>
    </div>
  )
}
export default function Reserva({ db, ahora, hacer, turno, cerrar }) {
  const [datos, set] = useState({
    ...turno,
    nombre: '',
    personas: turno.idCancha[0] === 'f' ? 10 : 8,
    confirmados: 6,
  })
  const [inicio] = useState(db.config)
  const [paso, ir] = useState(0)
  const [id, guardar] = useState()
  const [error, avisar] = useState('')
  const importes = precios(inicio, datos),
    total = suma(importes),
    pago = anticipo(inicio.modo, total)
  const resultado = db.reservas.find((r) => r.id === id)
  function enviar(e) {
    e.preventDefault()
    avisar('')
    if (!datos.nombre.trim()) {
      avisar('Escribe un nombre para reservar.')
      return
    }
    if (!paso) {
      ir(1)
      return
    }
    try {
      if (
        inicio.modo !== db.config.modo ||
        inicio.manual !== db.config.manual ||
        inicio.minutos !== db.config.minutos ||
        total !== suma(precios(db.config, datos))
      )
        throw Error('La configuración cambió. Vuelve al mapa y revisa la reserva.')
      const nuevo = hacer({ tipo: 'crear', dato: datos, total })
      guardar(nuevo.reservas[0].id)
    } catch (e) {
      avisar(e.message)
    }
  }
  return (
    <Modal
      cerrar={cerrar}
      titulo={
        resultado
          ? 'Reserva · ' + etiquetas[estado(resultado, ahora)]
          : paso
            ? 'Revisa tu reserva'
            : 'Organiza tu partido'
      }
    >
      {resultado ? (
        <>
          <Turno r={resultado} ahora={ahora} />
          <button className="accion mt-4" onClick={cerrar}>
            Volver al mapa
          </button>
          <Link className="secundario mt-2 w-full" to="/admin">
            Ver en Administración <ArrowRight />
          </Link>
        </>
      ) : (
        <form onSubmit={enviar} className="formulario">
          <DatosTurno r={{ ...datos, total, importes }} />
          {paso === 0 ? (
            <>
              <label>
                Nombre para la reserva
                <input
                  autoFocus
                  maxLength={60}
                  placeholder="Usa un nombre de ejemplo"
                  value={datos.nombre}
                  onChange={(e) => set({ ...datos, nombre: e.target.value })}
                  required
                />
              </label>
              <Participantes
                {...datos}
                cambiar={(parcial) => set({ ...datos, ...parcial })}
                total={total}
              />
            </>
          ) : (
            <>
              <p className="break-words">
                {datos.nombre} · {datos.confirmados} de {datos.personas} jugadores
              </p>
              {pago > 0 && <QR total={pago} />}
            </>
          )}
          <div>
            <div className="fila">
              <span>{modos[inicio.modo]}</span>
              <strong>{monto(pago)}</strong>
            </div>
            <div className="fila">
              <small>Saldo en cancha</small>
              <b>{monto(total - pago)}</b>
            </div>
          </div>
          <p className="nota">
            <Info />
            {inicio.manual
              ? 'Revisión manual · Bloqueo de ' + inicio.minutos + ' min.'
              : 'Confirmación automática.'}{' '}
            Pago simulado, sin cobro real.
          </p>
          {error && <p role="alert">{error}</p>}
          <button className="accion">
            {!paso
              ? 'Continuar'
              : inicio.manual
                ? 'Enviar solicitud'
                : pago
                  ? 'Confirmar pago simulado'
                  : 'Confirmar reserva'}
            <ArrowRight />
          </button>
          <button
            type="button"
            className="secundario w-full"
            onClick={() => {
              if (paso) {
                ir(0)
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
