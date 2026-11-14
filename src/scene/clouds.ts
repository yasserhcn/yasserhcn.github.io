import { spiralArmPoint } from './galaxy'
import { hexToRgb, mulberry32, type Rgb } from './random'

export interface CloudSpec {
  position: [number, number, number]
  scale: number
  rotation: number
  drift: number
  seed: number
  colorA: Rgb
  colorB: Rgb
  opacity: number
  core: number
}

const H_ALPHA: [Rgb, Rgb][] = [
  [hexToRgb('#7a2438'), hexToRgb('#2a0a1c')],
  [hexToRgb('#94304a'), hexToRgb('#351025')],
  [hexToRgb('#6c2036'), hexToRgb('#240814')],
]

const O_III: [Rgb, Rgb][] = [
  [hexToRgb('#1d6b66'), hexToRgb('#072326')],
  [hexToRgb('#2a8a83'), hexToRgb('#0a3033')],
]

const REFLECTION: [Rgb, Rgb][] = [
  [hexToRgb('#2f4d9e'), hexToRgb('#0a1436')],
  [hexToRgb('#3d5fbb'), hexToRgb('#101a44')],
]

const PALETTES = [...H_ALPHA, ...O_III, ...REFLECTION, ...H_ALPHA]

/** Large, low-opacity wisps of interstellar gas drifting around the galaxy. */
export function createGasClouds(): CloudSpec[] {
  const rng = mulberry32(0x2c0ffee)
  const clouds: CloudSpec[] = []

  for (let i = 0; i < 8; i += 1) {
    const angle = rng() * Math.PI * 2
    const distance = 4 + rng() * 12
    const cool = rng() < 0.5

    clouds.push({
      position: [
        Math.cos(angle) * distance,
        -2.4 + rng() * 5.4,
        Math.sin(angle) * distance - 2,
      ],
      scale: 7 + rng() * 12,
      rotation: rng() * Math.PI * 2,
      drift: (rng() - 0.5) * 0.015,
      seed: rng() * 10,
      colorA: cool ? hexToRgb('#1a1a4d') : hexToRgb('#241436'),
      colorB: cool ? hexToRgb('#0a1c33') : hexToRgb('#120a24'),
      opacity: 0.14 + rng() * 0.12,
      core: 0,
    })
  }

  return clouds
}

/** Compact, brighter nebulae nestled along the spiral arms. */
export function createNebulae(): CloudSpec[] {
  const rng = mulberry32(0x7e6a11)
  const nebulae: CloudSpec[] = []

  for (let i = 0; i < 22; i += 1) {
    const radius = 2.2 + Math.pow(rng(), 0.7) * 6.4
    const point = spiralArmPoint(rng, radius)
    const palette = PALETTES[Math.floor(rng() * PALETTES.length)]
    const y = (rng() - 0.5) * 0.4

    nebulae.push({
      position: [point.x, y, point.z],
      scale: 1.1 + Math.pow(rng(), 1.4) * 3.4,
      rotation: rng() * Math.PI * 2,
      drift: (rng() - 0.5) * 0.02,
      seed: rng() * 10,
      colorA: palette[0],
      colorB: palette[1],
      opacity: 0.14 + rng() * 0.2,
      core: 0.25 + rng() * 0.75,
    })
  }

  return nebulae
}
