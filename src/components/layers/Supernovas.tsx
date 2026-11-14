import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, Color, type Mesh, type ShaderMaterial } from 'three'
import { supernovaFragment, supernovaVertex } from '../../scene/shaders'
import { createSupernovas, type SupernovaEvent } from '../../scene/supernovas'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface SupernovaProps {
  event: SupernovaEvent
  timeRef: RefObject<number>
  reducedMotion: boolean
}

function Supernova({ event, timeRef, reducedMotion }: SupernovaProps) {
  const meshRef = useRef<Mesh>(null)
  const materialRef = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uIntensity: { value: 0 },
      uSeed: { value: event.seed },
      uSize: { value: event.size },
      uColor: { value: new Color().setRGB(...event.color) },
    }),
    [event],
  )

  useFrame(() => {
    const mesh = meshRef.current
    const material = materialRef.current
    if (!mesh || !material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const age = time - event.time
    const active = age >= 0 && age <= event.duration && sample.fade > 0.01

    mesh.visible = active
    if (!active) return

    const u = material.uniforms
    u.uProgress.value = age / event.duration
    u.uIntensity.value = event.brightness * sample.fade
  })

  return (
    <mesh
      ref={meshRef}
      position={event.position}
      visible={false}
      frustumCulled={false}
    >
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={supernovaVertex}
        fragmentShader={supernovaFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}

interface SupernovasProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function Supernovas({ timeRef, reducedMotion }: SupernovasProps) {
  const events = useMemo(() => createSupernovas(), [])

  return (
    <>
      {events.map((event, index) => (
        <Supernova
          key={index}
          event={event}
          timeRef={timeRef}
          reducedMotion={reducedMotion}
        />
      ))}
    </>
  )
}
