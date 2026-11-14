import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import type { Group } from 'three'
import { CYCLE, REDUCED_MOTION_TIME } from '../scene/timeline'
import { CameraDrift } from './CameraDrift'
import { CoreGlow } from './layers/CoreGlow'
import { CosmicGas } from './layers/CosmicGas'
import { GalaxyGlow } from './layers/GalaxyGlow'
import { GasClouds } from './layers/GasClouds'
import { Nebulae } from './layers/Nebulae'
import { BackgroundStars, GalaxyStars } from './layers/Stars'
import { Supernovas } from './layers/Supernovas'

interface GalaxySceneProps {
  reducedMotion: boolean
}

/** Optional ?t=<seconds> lets you preview a specific moment of the cycle. */
function getStartTime() {
  if (typeof window === 'undefined') return 0

  const value = Number(new URLSearchParams(window.location.search).get('t'))
  if (!Number.isFinite(value) || value <= 0) return 0

  return ((value % CYCLE) + CYCLE) % CYCLE
}

export function GalaxyScene({ reducedMotion }: GalaxySceneProps) {
  const startTime = useMemo(() => getStartTime(), [])
  const timeRef = useRef(startTime)
  const galaxyRef = useRef<Group>(null)
  const invalidate = useThree((state) => state.invalidate)
  const width = useThree((state) => state.size.width)
  const height = useThree((state) => state.size.height)

  // On tall screens the camera pulls back so the whole disk stays in frame.
  const aspect = width / Math.max(1, height)
  const cameraScale = aspect < 1.1 ? Math.min(2.4, 1.1 / aspect) : 1

  // The clock is clamped so a backgrounded tab doesn't skip whole phases.
  useFrame((_, delta) => {
    timeRef.current = reducedMotion
      ? REDUCED_MOTION_TIME
      : (timeRef.current + Math.min(delta, 0.1)) % CYCLE
  }, -1)

  useFrame(() => {
    if (!galaxyRef.current) return
    galaxyRef.current.rotation.y = reducedMotion ? 0.35 : timeRef.current * 0.014
  })

  useEffect(() => {
    if (reducedMotion) invalidate()
  }, [reducedMotion, invalidate])

  return (
    <>
      <CosmicGas timeRef={timeRef} reducedMotion={reducedMotion} />
      <BackgroundStars timeRef={timeRef} reducedMotion={reducedMotion} />

      <group ref={galaxyRef} rotation={[-0.06, 0, 0]} position={[0, -2.65 * cameraScale, 0]}>
        <GalaxyGlow timeRef={timeRef} reducedMotion={reducedMotion} />
        <GasClouds timeRef={timeRef} reducedMotion={reducedMotion} />
        <Nebulae timeRef={timeRef} reducedMotion={reducedMotion} />
        <GalaxyStars timeRef={timeRef} reducedMotion={reducedMotion} />
        <CoreGlow timeRef={timeRef} reducedMotion={reducedMotion} />
        <Supernovas timeRef={timeRef} reducedMotion={reducedMotion} />
      </group>

      <CameraDrift reducedMotion={reducedMotion} distanceScale={cameraScale} />
    </>
  )
}
