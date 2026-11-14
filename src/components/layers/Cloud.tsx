import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, Color, type ShaderMaterial } from 'three'
import type { CloudSpec } from '../../scene/clouds'
import { cloudFragment, cloudVertex } from '../../scene/shaders'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface CloudProps {
  spec: CloudSpec
  phase: 'gas' | 'nebula'
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function Cloud({ spec, phase, timeRef, reducedMotion }: CloudProps) {
  const materialRef = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uScale: { value: spec.scale },
      uRotation: { value: spec.rotation },
      uSeed: { value: spec.seed },
      uCore: { value: spec.core },
      uColorA: { value: new Color().setRGB(...spec.colorA) },
      uColorB: { value: new Color().setRGB(...spec.colorB) },
    }),
    [spec],
  )

  useFrame(() => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const progress = phase === 'gas' ? sample.gas : sample.nebulae
    const u = material.uniforms

    u.uTime.value = time
    u.uOpacity.value = spec.opacity * progress * sample.fade
    u.uRotation.value = spec.rotation + time * spec.drift
  })

  return (
    <mesh position={spec.position} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={cloudVertex}
        fragmentShader={cloudFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}
