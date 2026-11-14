import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, type ShaderMaterial } from 'three'
import { galaxyGlowFragment, galaxyGlowVertex } from '../../scene/shaders'
import { getCycleTime, sampleTimeline } from '../../scene/timeline'

interface GalaxyGlowProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

/**
 * A smooth, luminous haze lying in the galaxy plane. It fills the gaps between
 * individual stars so the disk reads as a continuous object rather than dots.
 */
export function GalaxyGlow({ timeRef, reducedMotion }: GalaxyGlowProps) {
  const materialRef = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
      uTime: { value: 0 },
    }),
    [],
  )

  useFrame(() => {
    const material = materialRef.current
    if (!material) return

    const time = getCycleTime(timeRef.current, reducedMotion)
    const sample = sampleTimeline(time)
    const u = material.uniforms

    u.uTime.value = time
    u.uIntensity.value = 0.3 * sample.stars * sample.fade
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} frustumCulled={false}>
      <planeGeometry args={[24, 24]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={galaxyGlowVertex}
        fragmentShader={galaxyGlowFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}
