import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, type ShaderMaterial } from 'three'
import {
  createBackgroundStars,
  createGalaxyStars,
  type StarField,
} from '../../scene/galaxy'
import { starFragment, starVertex } from '../../scene/shaders'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface StarUniforms {
  [key: string]: { value: number }
  uTime: { value: number }
  uStars: { value: number }
  uFade: { value: number }
  uPixelRatio: { value: number }
}

function createUniforms(): StarUniforms {
  return {
    uTime: { value: 0 },
    uStars: { value: 0 },
    uFade: { value: 0 },
    uPixelRatio: { value: 1 },
  }
}

function StarPoints({
  field,
  uniforms,
  materialRef,
}: {
  field: StarField
  uniforms: StarUniforms
  materialRef: RefObject<ShaderMaterial | null>
}) {
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[field.colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[field.sizes, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[field.seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={starVertex}
        fragmentShader={starFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

interface StarLayerProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function GalaxyStars({ timeRef, reducedMotion }: StarLayerProps) {
  const field = useMemo(() => createGalaxyStars(), [])
  const uniforms = useMemo(() => createUniforms(), [])
  const materialRef = useRef<ShaderMaterial>(null)

  useFrame((state) => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const u = material.uniforms

    u.uTime.value = time
    u.uStars.value = sample.stars
    u.uFade.value = sample.fade
    u.uPixelRatio.value = state.gl.getPixelRatio()
  })

  return <StarPoints field={field} uniforms={uniforms} materialRef={materialRef} />
}

export function BackgroundStars({ timeRef, reducedMotion }: StarLayerProps) {
  const field = useMemo(() => createBackgroundStars(), [])
  const uniforms = useMemo(() => createUniforms(), [])
  const materialRef = useRef<ShaderMaterial>(null)

  useFrame((state) => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const u = material.uniforms

    u.uTime.value = time
    u.uStars.value = sample.stars
    u.uFade.value = sample.fade * 0.55
    u.uPixelRatio.value = state.gl.getPixelRatio()
  })

  return <StarPoints field={field} uniforms={uniforms} materialRef={materialRef} />
}
