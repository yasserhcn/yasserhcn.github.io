import { Canvas } from '@react-three/fiber'
import { GalaxyScene } from './GalaxyScene'

interface GalaxyCanvasProps {
  reducedMotion: boolean
}

export function GalaxyCanvas({ reducedMotion }: GalaxyCanvasProps) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        camera={{ position: [0, 8.2, 14.6], fov: 48, near: 0.1, far: 220 }}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <color attach="background" args={['#000000']} />
        <GalaxyScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
