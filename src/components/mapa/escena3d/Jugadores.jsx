import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as T from 'three'

const punto = (x, y, z) => new T.Vector3(x, y, z)
const eje = punto(0, 1, 0)
const piel = ['#cc835c', '#a35c3c', '#eeac79', '#754225']

export default function Jugadores({ campo, reducido }) {
  const piezas = useRef(),
    balon = useRef(),
    sombras = useRef()
  const obj = useMemo(() => new T.Object3D(), [])
  const tiempo = useRef(0)
  useFrame((_, dt) => {
    const m = piezas.current
    if (!m) return
    if (!reducido) tiempo.current += Math.min(dt, 0.075)
    const t = tiempo.current,
      f = campo.futbol
    let n = 0
    function parte(p, q, r, color, ancho = r) {
      obj.position.lerpVectors(p, q, 0.5)
      obj.scale.set(ancho, p.distanceTo(q) / 2 + r * 0.4, r)
      obj.quaternion.setFromUnitVectors(eje, q.clone().sub(p).normalize())
      obj.updateMatrix()
      m.setMatrixAt(n, obj.matrix)
      m.setColorAt(n++, new T.Color(color))
    }
    function sombra(i, x, z) {
      obj.position.set(x, 0.085, z)
      obj.scale.set(0.66, 0.018, 0.44)
      obj.rotation.set(0, 0, 0)
      obj.updateMatrix()
      sombras.current.setMatrixAt(i, obj.matrix)
    }
    // Secuencia cíclica de pases y trayectorias de balón entre contactos.
    const posiciones = f
      ? [
          [-24, 0],
          [-15, -7],
          [-15, 6],
          [-5, -4],
          [-3, 6],
          [24, 0],
          [14, 8],
          [13, -6],
          [5, 3],
          [3, -7],
        ]
      : [
          [-3, -6],
          [3, -6],
          [-2, -1.75],
          [2, -2],
          [3, 6],
          [-3, 6],
          [2, 2],
          [-2, 2],
        ]
    const pases = f ? [1, 3, 4, 8, 6, 7, 9, 3, 2, 0] : [0, 3, 7, 4, 6, 2, 5, 7, 3, 1]
    const tick = t / (f ? 1.52 : 1.24),
      i = Math.floor(tick),
      u = tick - i
    const a = pases[i % pases.length],
      b = pases[(i + 1) % pases.length]
    const centros = posiciones.map(([x, z], j) => [
      x + Math.sin(t * 1.6 + j) * (f ? 2.2 : 0.67),
      z + Math.cos(t * 1.85 + j) * (f ? 1.35 : 0.55),
    ])
    const bx = T.MathUtils.lerp(centros[a][0], centros[b][0], u)
    const bz = T.MathUtils.lerp(centros[a][1], centros[b][1], u)
    const by = (f ? 0.25 : 2.35) + (f ? 0.9 : 2.65) * 4 * u * (1 - u)
    balon.current.position.set(bx, by, bz)
    sombra(centros.length, bx, bz)
    centros.forEach(([x, z], j) => {
      const k = j < centros.length / 2 ? 1 : -1
      const color = k > 0 ? '#ff5d00' : '#ecf7ff',
        short = k > 0 ? '#212232' : '#2853d0'
      const contacto = j === a ? Math.max(0, 1 - u * 5) : j === b ? Math.max(0, 5 * u - 4) : 0
      const paso = Math.sin(t * (f ? 10 : 7) + j),
        salto = f ? 0 : contacto * 0.45
      const angle = f ? Math.atan2(k, 0.38 * Math.sin(j + t)) : Math.atan2(0.3 * Math.sin(j + t), k)
      const sn = Math.sin(angle),
        cs = Math.cos(angle)
      const local = (s, h, d) =>
        punto(x + cs * s + sn * d, (h + salto + 0.055 * Math.abs(paso)) * 1.16, z + cs * d - sn * s)
      const tez = piel[j % 4]
      sombra(j, x, z)
      parte(local(0, 0.96, 0), local(0, 1.47, 0.12), 0.205, color, 0.295)
      parte(local(0, 0.78, 0), local(0, 0.96, 0), 0.195, short, 0.24)
      parte(local(0, 1.61, 0.14), local(0, 1.78, 0.14), 0.166, tez)
      parte(local(0, 1.77, 0.1), local(0, 1.85, 0.1), 0.172, '#221d19')
      for (const s of [-1, 1]) {
        const swing = paso * s
        const rodilla = local(s * 0.14, 0.51, 0.15 + swing * 0.24)
        const pie = local(
          s * 0.15,
          0.1 + Math.max(0, -swing) * 0.18,
          0.32 * swing - 0.12 + (s > 0 && f ? contacto * 0.4 : 0),
        )
        parte(local(s * 0.12, 0.87, 0), rodilla, 0.133, short)
        parte(rodilla, pie, 0.092, color)
        parte(pie, pie.clone().add(punto(sn * 0.19, 0, cs * 0.19)), 0.09, '#16151a')
        const alza = f ? 0 : contacto
        const codo = local(0.37 * s, 1.15 + alza * 0.59, 0.04 - 0.19 * swing)
        parte(local(0.23 * s, 1.45, 0.08), codo, 0.112, color)
        parte(codo, local(0.25 * s, 1.12 + alza * 1.03, 0.32 - 0.15 * swing), 0.081, tez)
      }
    })
    m.count = n
    m.instanceMatrix.needsUpdate = true
    m.instanceColor.needsUpdate = true
    sombras.current.count = centros.length + 1
    sombras.current.instanceMatrix.needsUpdate = true
  })
  return (
    <group position={[campo.x, 0, campo.z]}>
      <instancedMesh ref={piezas} args={[null, null, 148]} frustumCulled={false}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={sombras} args={[null, null, 11]} frustumCulled={false}>
        <sphereGeometry args={[1, 12, 6]} />
        <meshBasicMaterial transparent opacity={0.44} color="#000" />
      </instancedMesh>
      <mesh ref={balon}>
        <sphereGeometry args={[0.24, 16, 12]} />
        <meshStandardMaterial color={campo.futbol ? '#ffffff' : '#ffec3f'} emissive="#675100" />
      </mesh>
    </group>
  )
}
