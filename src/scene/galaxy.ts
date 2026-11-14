import { gaussian, hexToRgb, mulberry32, type Rgb, type Rng } from './random'

const TAU = Math.PI * 2
const ARMS = 4
export const GALAXY_RADIUS = 9.5

const DISK_PALETTE: { color: Rgb; weight: number }[] = [
  { color: hexToRgb('#dfe9ff'), weight: 0.27 },
  { color: hexToRgb('#b7cdff'), weight: 0.24 },
  { color: hexToRgb('#f7f9ff'), weight: 0.16 },
  { color: hexToRgb('#ffeacb'), weight: 0.16 },
  { color: hexToRgb('#ffd29c'), weight: 0.11 },
  { color: hexToRgb('#ff9f7d'), weight: 0.06 },
]

const BULGE_PALETTE: { color: Rgb; weight: number }[] = [
  { color: hexToRgb('#ffe3b5'), weight: 0.42 },
  { color: hexToRgb('#ffd097'), weight: 0.28 },
  { color: hexToRgb('#fff3da'), weight: 0.2 },
  { color: hexToRgb('#f4b978'), weight: 0.1 },
]

function weightedColor(rng: Rng, palette: typeof DISK_PALETTE): Rgb {
  let roll = rng()
  for (const entry of palette) {
    roll -= entry.weight
    if (roll <= 0) return entry.color
  }
  return palette[palette.length - 1].color
}

/** A point on one of the four logarithmic spiral arms. */
export function spiralArmPoint(rng: Rng, radius: number) {
  const arm = Math.floor(rng() * ARMS)
  const armOffset = arm * (TAU / ARMS)
  const theta = armOffset + Math.log(Math.max(radius, 0.35) / 0.4) * 1.85
  const spread = 0.09 + 0.2 / (1 + radius * 0.55)
  const angle = theta + gaussian(rng) * spread
  const jitteredRadius = radius + gaussian(rng) * (0.1 + radius * 0.035)

  return {
    x: Math.cos(angle) * jitteredRadius,
    z: Math.sin(angle) * jitteredRadius,
  }
}

export interface StarField {
  count: number
  positions: Float32Array
  colors: Float32Array
  sizes: Float32Array
  seeds: Float32Array
}

function makeStar(
  rng: Rng,
  positions: Float32Array,
  colors: Float32Array,
  sizes: Float32Array,
  seeds: Float32Array,
  index: number,
  x: number,
  y: number,
  z: number,
  color: Rgb,
  size: number,
) {
  positions[index * 3] = x
  positions[index * 3 + 1] = y
  positions[index * 3 + 2] = z
  colors[index * 3] = color[0]
  colors[index * 3 + 1] = color[1]
  colors[index * 3 + 2] = color[2]
  sizes[index] = size
  seeds[index] = rng() * 0.88
}

export function createGalaxyStars(count = 15000): StarField {
  const rng = mulberry32(0x9a1a7e)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const seeds = new Float32Array(count)

  for (let i = 0; i < count; i += 1) {
    const isBulge = rng() < 0.2

    if (isBulge) {
      const radius = 0.12 + Math.pow(rng(), 1.8) * 2.1
      const angle = rng() * TAU
      const thickness = 0.5 * (1 - radius / 3)
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = gaussian(rng) * Math.max(0.08, thickness)
      const color = weightedColor(rng, BULGE_PALETTE)
      const size = 0.06 + Math.pow(rng(), 2.2) * 0.25

      makeStar(rng, positions, colors, sizes, seeds, i, x, y, z, color, size)
      continue
    }

    // Exponential disk: dense toward the center, sparse at the rim.
    const radius = Math.min(
      GALAXY_RADIUS,
      -3.3 * Math.log(1 - rng() * 0.93) + 0.15,
    )
    const onArm = rng() > 0.14
    let x: number
    let z: number

    if (onArm) {
      const point = spiralArmPoint(rng, radius)
      x = point.x
      z = point.z
    } else {
      const angle = rng() * TAU
      x = Math.cos(angle) * radius
      z = Math.sin(angle) * radius
    }

    // Thin disk with a slight flare at the outer edge.
    const y = gaussian(rng) * (0.05 + (radius / GALAXY_RADIUS) * 0.06)

    const color = weightedColor(rng, DISK_PALETTE)
    const young = rng() < 0.035 && radius > 2
    const size = young
      ? 0.18 + Math.pow(rng(), 1.6) * 0.3
      : 0.05 + Math.pow(rng(), 2.8) * 0.24

    makeStar(rng, positions, colors, sizes, seeds, i, x, y, z, color, size)
  }

  return { count, positions, colors, sizes, seeds }
}

export function createBackgroundStars(count = 1100): StarField {
  const rng = mulberry32(0x51d3f0)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const seeds = new Float32Array(count)

  const palette: Rgb[] = [
    hexToRgb('#c8d8ff'),
    hexToRgb('#e8eeff'),
    hexToRgb('#fff2dc'),
    hexToRgb('#8fa6d8'),
  ]

  for (let i = 0; i < count; i += 1) {
    // A wide shell of distant field stars behind the galaxy.
    const radius = 38 + rng() * 42
    const theta = rng() * TAU
    const phi = Math.acos(2 * rng() - 1)
    const flat = 0.55 + rng() * 0.45

    const x = radius * Math.sin(phi) * Math.cos(theta)
    const y = radius * Math.cos(phi) * flat
    const z = radius * Math.sin(phi) * Math.sin(theta)

    const color = palette[Math.floor(rng() * palette.length)]
    const dim = 0.22 + rng() * 0.38
    const size = 0.04 + Math.pow(rng(), 2.2) * 0.11

    makeStar(
      rng,
      positions,
      colors,
      sizes,
      seeds,
      i,
      x,
      y,
      z,
      [color[0] * dim, color[1] * dim, color[2] * dim],
      size,
    )
  }

  return { count, positions, colors, sizes, seeds }
}
