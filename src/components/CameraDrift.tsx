import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'

interface CameraDriftProps {
  reducedMotion: boolean
  distanceScale: number
}

/**
 * Barely-there parallax. It keeps the scene feeling alive without pulling
 * attention away from the copy.
 */
export function CameraDrift({ reducedMotion, distanceScale }: CameraDriftProps) {
  const pointer = useThree((state) => state.pointer)

  useFrame((state, delta) => {
    const camera = state.camera
    const baseY = 8.2 * distanceScale
    const baseZ = 14.6 * distanceScale

    if (reducedMotion) {
      camera.position.set(0, baseY, baseZ)
      camera.lookAt(0, 0, 0)
      return
    }

    camera.position.x = MathUtils.damp(
      camera.position.x,
      pointer.x * 0.8 * distanceScale,
      1.6,
      delta,
    )
    camera.position.y = MathUtils.damp(
      camera.position.y,
      baseY + pointer.y * 0.45 * distanceScale,
      1.6,
      delta,
    )
    camera.position.z = MathUtils.damp(camera.position.z, baseZ, 1.6, delta)
    camera.lookAt(0, 0, 0)
  })

  return null
}
