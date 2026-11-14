import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, type ShaderMaterial } from 'three'
import { cosmicGasFragment, cosmicGasVertex } from '../../scene/shaders'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface CosmicGasProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function CosmicGas({ timeRef, reducedMotion }: CosmicGasProps) {
  const materialRef = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uAspect: { value: 1 },
    }),
    [],
  )

  useFrame((state) => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const u = material.uniforms

    u.uTime.value = time
    u.uOpacity.value = 1.0 * sample.gas * sample.fade
    u.uAspect.value = state.size.width / Math.max(1, state.size.height)
  })

  return (
    <mesh frustumCulled={false} renderOrder={-1000}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={cosmicGasVertex}
        fragmentShader={cosmicGasFragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}
