import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, type ShaderMaterial } from 'three'
import { glowFragment, glowVertex } from '../../scene/shaders'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface CoreGlowProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function CoreGlow({ timeRef, reducedMotion }: CoreGlowProps) {
  const materialRef = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
      uSize: { value: 3 },
    }),
    [],
  )

  useFrame(() => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const u = material.uniforms

    u.uIntensity.value = 0.5 * sample.core * sample.fade
    u.uSize.value = 2.4 + 3.2 * sample.core
  })

  return (
    <mesh frustumCulled={false} renderOrder={2}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={glowVertex}
        fragmentShader={glowFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}
