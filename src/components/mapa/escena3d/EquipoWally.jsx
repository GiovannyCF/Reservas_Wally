import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as T from 'three'
import { crearAtleta } from './atletaWally'

// Posiciones de defensa y ataque, con un margen para los desplazamientos laterales.
const puestos = [
  [-3, -6.6],
  [2.55, -6.1],
  [-1.9, -2.65],
  [2.55, -2.7],
  [2.7, 6.45],
  [-2.9, 6.55],
  [1.96, 2.2],
  [-2.62, 2.14],
].map(([x, z], i) => ({
  x,
  z,
  frente: z < 0 ? 1 : -1,
  red: Math.abs(z) < 4,
  escala: [1.21, 1.17, 1.24, 1.19, 1.22, 1.18, 1.25, 1.2][i],
}))
const pases = [0, 3, 5, 7, 1, 2, 4, 6]
const duracion = 1.38
const arriba = new T.Vector3(0, 1, 0)
const eje = new T.Vector3(),
  flexion = new T.Vector3(),
  articulacion = new T.Vector3()
const raiz = new T.Vector3(),
  extremo = new T.Vector3()
const objeto = new T.Object3D()

function orientar(hueso, desde, hasta) {
  eje.subVectors(hasta, desde)
  hueso.position.copy(desde)
  hueso.scale.y = eje.length()
  hueso.quaternion.setFromUnitVectors(arriba, eje.normalize())
}

// Resuelve una cadena de dos segmentos con la articulación en el plano de flexión.
function doblar(desde, hasta, largo, dx, dy, dz) {
  eje.subVectors(hasta, desde)
  const distancia = eje.length()
  eje.normalize()
  flexion.set(dx, dy, dz)
  flexion.addScaledVector(eje, -flexion.dot(eje)).normalize()
  const altura = Math.sqrt(Math.max(0, largo * largo - distancia * distancia * 0.25))
  articulacion.lerpVectors(desde, hasta, 0.5).addScaledVector(flexion, altura)
}

function texturaSombra() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')
  const gradiente = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradiente.addColorStop(0, '#281608bf')
  gradiente.addColorStop(0.55, '#28160861')
  gradiente.addColorStop(1, '#28160800')
  ctx.fillStyle = gradiente
  ctx.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(canvas)
}
function sombra(malla, i, x, z, ancho, largo) {
  objeto.position.set(x, 0.065, z)
  objeto.rotation.set(-Math.PI / 2, 0, 0)
  objeto.scale.set(ancho, largo, 1)
  objeto.updateMatrix()
  malla.setMatrixAt(i, objeto.matrix)
}

function animar({ cuerpo, articulaciones: h }, i, t, distancia, pelota, sombras) {
  const { x, z, frente, red, escala } = puestos[i]
  const toque = 1 - T.MathUtils.smoothstep(Math.abs(distancia), 0.06, 0.54)
  const prepara = 1 - T.MathUtils.smoothstep(Math.abs(distancia + 0.36), 0, 0.26)
  const salto = red ? 0.32 * Math.max(0, 1 - (distancia / 0.32) ** 2) : 0
  const giro = Math.atan2((pelota.x - x) * 0.13 * (1 - toque), frente)
  const lado = 0.074 * Math.sin(t * 2.32 + i * 2) * (1 - toque)
  const alto =
    0.842 +
    (red ? 0.047 : -0.023) * (1 - toque) +
    salto +
    0.022 * Math.sin(t * 3.5 + i) * (1 - toque) +
    (red ? 0.14 : -0.108) * toque -
    0.096 * prepara
  const inclinacion = T.MathUtils.lerp(red ? 0.19 : 0.35, red ? 0.07 : 0.406, toque) + 0.1 * prepara
  cuerpo.position.set(x, 0.044, z)
  cuerpo.scale.setScalar(escala)
  cuerpo.rotation.y = giro
  h.torso.position.set(lado, alto, -0.072 * (1 - toque))
  h.torso.rotation.x = inclinacion
  const pecho = alto + 0.504 * Math.cos(inclinacion)
  const avance = h.torso.position.z + 0.504 * Math.sin(inclinacion)
  h.cabeza.position.set(
    lado,
    alto + 0.79 * Math.cos(inclinacion),
    h.torso.position.z + 0.79 * Math.sin(inclinacion),
  )
  h.cabeza.rotation.set(-0.15 - 0.055 * pelota.y, 0.12 * Math.sin(t + i) * (1 - toque), 0)

  sombra(sombras, i * 3, x + 0.19, z + 0.08, 1.83, 1.03)
  for (const s of [-1, 1]) {
    // Los apoyos quedan en el suelo mientras cadera y rodillas absorben el movimiento.
    const pie = h['pie' + s]
    pie.position.set(
      s * (red ? 0.29 - 0.115 * toque : 0.35),
      0.105 + salto,
      s * (i % 2 ? -0.157 : 0.157),
    )
    pie.rotation.y = 0.19 * s
    extremo.set(lado + s * 0.108, alto - 0.025, h.torso.position.z)
    doblar(pie.position, extremo, 0.463, s * 0.32, 0, 1)
    orientar(h['pierna' + s], pie.position, articulacion)
    orientar(h['muslo' + s], articulacion, extremo)
    raiz.copy(pie.position).multiplyScalar(escala).applyQuaternion(cuerpo.quaternion)
    sombra(sombras, i * 3 + (s === 1 ? 1 : 2), x + raiz.x, z + raiz.z, 0.48, 0.43)

    // Los defensores reciben con antebrazos juntos y los delanteros colocan sobre la cabeza.
    raiz.set(lado + s * 0.241, pecho, avance)
    const guardia = (red ? 0.045 : -0.32) + 0.075 * Math.sin(t * 3 + i + s * 0.6)
    extremo.set(
      lado + s * T.MathUtils.lerp(0.315 + 0.055 * Math.sin(t * 2 + i), red ? 0.119 : 0.067, toque),
      pecho + T.MathUtils.lerp(guardia, red ? 0.621 : -0.165, toque),
      avance + T.MathUtils.lerp(0.412, red ? 0.226 : 0.612, toque),
    )
    doblar(raiz, extremo, 0.35, s * 0.57, -1, -0.48)
    orientar(h['brazo' + s], raiz, articulacion)
    orientar(h['antebrazo' + s], articulacion, extremo)
  }
}

function contacto(i) {
  const { x, z, frente, red, escala } = puestos[i]
  return new T.Vector3(
    x,
    0.044 + escala * (red ? 2.695 : 1.18),
    z + frente * escala * (red ? 0.31 : 0.745),
  )
}
const puntos = pases.map(contacto)

export default function EquipoWally({ campo, reducido }) {
  const balon = useRef(),
    sombras = useRef(),
    tiempo = useRef(0.12)
  const equipo = useMemo(() => {
    const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 })
    return puestos.map((_, i) => crearAtleta(i, material))
  }, [])
  const textura = useMemo(texturaSombra, [])
  useEffect(
    () => () => {
      equipo.forEach(({ cuerpo }) => {
        cuerpo.skeleton.dispose()
        cuerpo.geometry.dispose()
      })
      equipo[0].cuerpo.material.dispose()
      textura.dispose()
    },
    [equipo, textura],
  )

  useFrame((_, dt) => {
    if (!reducido) tiempo.current += Math.min(dt, 0.075)
    const t = tiempo.current
    const fase = t / duracion,
      actual = Math.floor(fase) % pases.length
    const siguiente = (actual + 1) % pases.length
    const u = fase - Math.floor(fase)
    const pelota = balon.current.position
    pelota.lerpVectors(puntos[actual], puntos[siguiente], u)
    pelota.y += 0.5 * 9.81 * duracion * duracion * u * (1 - u)
    sombra(sombras.current, 24, pelota.x, pelota.z, 0.56, 0.43)
    equipo.forEach((atleta, i) => {
      const diferencia = i === pases[actual] ? u : i === pases[siguiente] ? u - 1 : 2
      animar(atleta, i, t, diferencia * duracion, pelota, sombras.current)
    })
    sombras.current.instanceMatrix.needsUpdate = true
  })
  return (
    <group position={[campo.x, 0, campo.z]}>
      {equipo.map(({ cuerpo }, i) => (
        <primitive key={i} object={cuerpo} />
      ))}
      <instancedMesh ref={sombras} args={[null, null, 25]} frustumCulled={false}>
        <planeGeometry />
        <meshBasicMaterial map={textura} transparent depthWrite={false} />
      </instancedMesh>
      <mesh ref={balon}>
        <sphereGeometry args={[0.24, 16, 12]} />
        <meshStandardMaterial color="#ffec3f" emissive="#675100" />
      </mesh>
    </group>
  )
}
