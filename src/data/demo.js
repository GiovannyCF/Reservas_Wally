import { canchas } from './canchas.js'
export const modos = { qr: 'Pago completo por QR', sena: 'Seña del 50 %', cancha: 'Pago en cancha' }
export const inicialConfig = () => ({
  modo: 'sena',
  manual: false,
  minutos: 15,
  canchas: Object.fromEntries(
    canchas.map((c) => [
      c.id,
      {
        abierto: true,
        inicio: 15,
        fin: 22,
        tarde: c.futbol ? 120 : 60,
        noche: c.futbol ? 150 : 60,
      },
    ]),
  ),
})
export const nombres = [
  'Laura Paz',
  'Marco Díaz',
  'Sara Ortiz',
  'Lucas Ríos',
  'Diego Flores',
  'Carla Cruz',
  'Enzo Ruiz',
  'Martín Luna',
  'Camila Vega',
  'José Lima',
  'Mateo Vargas',
  'Elena Suárez',
]
