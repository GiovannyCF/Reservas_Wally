import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as T from 'three'
import plano from '../../../assets/plano.png'
import { canchas, cancha } from '../../../data/canchas'
import { superficie, malla, resplandor, haz, estructura, entorno } from './materiales'
import Jugadores from './Jugadores'
import EquipoWally from './EquipoWally'

function Camara({ campo, reducido }) {
  const progreso = useRef(0)
  const destino = useRef(campo)
  const inicio = useRef(reducido ? 1 : 0)
  useFrame(({ camera: c, size, invalidate }, dt) => {
    const k = Math.min(dt, 0.065)
    if (campo) destino.current = campo
    const dato = destino.current
    let v = progreso.current
    v = reducido ? Number(!!campo) : T.MathUtils.clamp(v + k * (campo ? 1.22 : -1.62), 0, 1)
    progreso.current = v
    inicio.current = Math.min(1, inicio.current + k * 1.5)
    const u = v * v * (3 - 2 * v),
      ratio = size.width / size.height
    const f = dato?.futbol
    const x = (dato?.x || 0) * u,
      z = (dato?.z || 0) * u
    const elev = Math.PI / 2 - 0.0001 - u * (f ? 0.93 : 0.88),
      az = (f ? 0.27 : 0.42) * u
    c.position.set(
      x + 125 * Math.cos(elev) * Math.sin(az),
      125 * Math.sin(elev) + u * 1.4,
      z + 125 * Math.cos(elev) * Math.cos(az),
    )
    c.lookAt(x, u * 1.4, z)
    const alto = Math.max(f ? 29 : 26, (f ? 73 : 28) / ratio)
    const zoom = 1 + Math.pow(1 - inicio.current, 3) * 0.1
    c.top = T.MathUtils.lerp(62.7, alto / 2, u) * zoom
    c.bottom = -c.top
    c.right = T.MathUtils.lerp(62.7, (alto * ratio) / 2, u) * zoom
    c.left = -c.right
    c.updateProjectionMatrix()
    if (inicio.current < 1 || v !== Number(!!campo) || (campo && !reducido)) invalidate()
  })
  return null
}

// Cubierta traslúcida en la vista aérea. Se recoge al acercarse la cámara.
function Cubierta({ w, d, abierta, reducido }) {
  const techo = useRef()
  useFrame(({ invalidate }, dt) => {
    const objetivo = abierta ? 0.025 : 1
    const escala = techo.current.scale
    escala.z = reducido ? objetivo : T.MathUtils.damp(escala.z, objetivo, 10, Math.min(dt, 0.1))
    if (Math.abs(escala.z - objetivo) > 0.001) invalidate()
  })
  return (
    <group ref={techo} position={[0, 5.48, -d / 2]}>
      <mesh position-z={d / 2}>
        <boxGeometry args={[w, 0.12, d]} />
        <meshStandardMaterial transparent opacity={0.12} depthWrite={false} color="#adcce8" />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position-z={(i * d) / 4}>
          <boxGeometry args={[w, 0.17, 0.12]} />
          <meshStandardMaterial color="#89919a" />
        </mesh>
      ))}
    </group>
  )
}
function Campo({ campo, estado, seleccion, activo, foco, recursos, reducido }) {
  const { x, z, w, d, futbol } = campo
  const edificio = useMemo(() => estructura(campo), [campo])
  const material = useRef(),
    focos = useRef(),
    borde = useRef()
  const progreso = useRef(0)
  const fija = foco || estado === 'reservada'
  const solicitarCuadro = useThree((s) => s.invalidate)
  // El lienzo en reposo no recibe cambios de propiedades al enfocar un botón HTML.
  useEffect(() => {
    solicitarCuadro()
  }, [activo, estado, foco, seleccion, solicitarCuadro])
  const luces = useMemo(
    () =>
      [-1, 1].flatMap((k) =>
        [-1, 0, 1].map((j) =>
          futbol ? [w * 0.375 * j, 7.33, (k * d) / 2] : [k * (w / 2 - 0.32), 5.13, j * d * 0.34],
        ),
      ),
    [campo],
  )
  useFrame(({ invalidate }, dt) => {
    // Una sola línea de tiempo reversible permite salir a mitad del encendido.
    const objetivo = fija || activo ? 1 : 0
    const paso = Math.min(dt, 0.05) / (activo ? 0.62 : 0.22)
    const v = (progreso.current =
      fija || reducido
        ? objetivo
        : T.MathUtils.clamp(progreso.current + (activo ? paso : -paso), 0, 1))
    if (v !== objetivo) invalidate()
    material.current.color.setScalar((estado === 'pendiente' ? 0.46 : 0.31) + v * 0.57)
    focos.current.visible = v > 0
    focos.current.children.forEach((par, i) => {
      // Recorrer el perímetro en orden, sin saltar entre esquinas opuestas.
      const orden = i < 3 ? i : 8 - i
      const intensidad = T.MathUtils.smoothstep(v * 7, orden, orden + 2)
      par.children[0].material.opacity = intensidad * (foco ? 0.57 : 0.96)
      par.children[1].material.opacity = intensidad * 0.85
    })
    borde.current.color.set(
      seleccion || activo ? '#ff7300' : estado === 'pendiente' ? '#eaa74d' : '#50606b',
    )
  })
  const red = recursos.red
  return (
    <group position={[x, 0, z]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.012}>
        <planeGeometry args={[w + 1, d + 1]} />
        <meshBasicMaterial ref={borde} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.035}>
        <planeGeometry args={[w, d]} />
        <meshBasicMaterial ref={material} map={futbol ? recursos.pasto : recursos.madera} />
      </mesh>
      <mesh geometry={edificio}>
        <meshStandardMaterial vertexColors color={foco ? '#fff' : '#b9c3cf'} />
      </mesh>
      {!futbol && <Cubierta w={w} d={d} abierta={foco || activo} reducido={reducido} />}
      {!futbol && (
        <mesh position-y={2.2}>
          <planeGeometry args={[w - 0.4, 1.17]} />
          <meshBasicMaterial
            map={red}
            side={T.DoubleSide}
            transparent
            color="#1b1810"
            depthWrite={false}
          />
        </mesh>
      )}
      {futbol &&
        [-1, 1].map((k) => (
          <group key={k}>
            <mesh position={[k * (w * 0.447 + 1.75), 1.1, 0]} rotation-y={Math.PI / 2}>
              <planeGeometry args={[5.8, 2.2]} />
              <meshBasicMaterial map={red} transparent side={T.DoubleSide} depthWrite={false} />
            </mesh>
            <mesh position={[0, 2, (k * d) / 2]}>
              <planeGeometry args={[w, 4]} />
              <meshBasicMaterial
                transparent
                opacity={0.17}
                map={red}
                side={T.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      <group ref={focos}>
        {luces.map(([x, y, z], i) => (
          <group key={i}>
            <sprite position={[x, y, z]} scale={futbol ? [8, 8, 1] : [3.8, 3.8, 1]}>
              <spriteMaterial
                transparent
                depthWrite={false}
                map={recursos.halo}
                blending={T.AdditiveBlending}
              />
            </sprite>
            <mesh rotation-x={-Math.PI / 2} position={[x * 0.72, 0.05, z * 0.69]}>
              <planeGeometry args={futbol ? [w * 0.45, d * 0.85] : [w * 0.95, d * 0.47]} />
              <meshBasicMaterial map={recursos.haz} transparent depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
function Escenario({ estados, elegida, hover, foco, reducido }) {
  const fondo = useLoader(T.TextureLoader, plano)
  fondo.colorSpace = T.SRGBColorSpace
  const geo = useMemo(() => entorno(), [])
  const recursos = useMemo(
    () => ({
      pasto: superficie(true),
      madera: superficie(false),
      red: malla(),
      halo: resplandor(),
      haz: haz(),
    }),
    [],
  )
  useEffect(
    () => () => {
      Object.values(recursos).forEach((t) => t.dispose())
      geo.dispose()
    },
    [recursos, geo],
  )
  const detalle = foco ? cancha(elegida) : null
  return (
    <>
      <Camara campo={detalle} reducido={reducido} />
      <color attach="background" args={['#10201b']} />
      <hemisphereLight intensity={1.65} color="#e0efff" groundColor="#878080" />
      <directionalLight intensity={1.7} position={[-40, 60, 20]} color="#ffeacb" />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.06}>
        <planeGeometry args={[360, 340]} />
        <meshBasicMaterial color="#15281e" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2}>
        <planeGeometry args={[125.4, 125.4]} />
        <meshBasicMaterial color="#848799" map={fondo} />
      </mesh>
      <group scale={[1, 1, 1.254]}>
        <mesh geometry={geo}>
          <meshStandardMaterial vertexColors color="#a5abbb" />
        </mesh>
      </group>
      {canchas.map((c) => (
        <Campo
          key={c.id}
          campo={c}
          estado={estados[c.id]}
          seleccion={elegida === c.id}
          foco={detalle === c}
          activo={hover === c.id && estados[c.id] === 'libre'}
          recursos={recursos}
          reducido={reducido}
        />
      ))}
      {detalle?.futbol && <Jugadores key={detalle.id} campo={detalle} reducido={reducido} />}
      {detalle && !detalle.futbol && (
        <EquipoWally key={detalle.id} campo={detalle} reducido={reducido} />
      )}
    </>
  )
}
export default function Complejo({ fallo, ...props }) {
  return (
    <Canvas
      frameloop="demand"
      orthographic
      camera={{ manual: true, position: [0, 125, 0], near: 0.1, far: 350 }}
      dpr={[1, innerWidth < 720 ? 1.35 : 1.7]}
      gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener('webglcontextlost', fallo, { once: true })
      }
    >
      <Escenario {...props} />
    </Canvas>
  )
}
