/**
 * The full cycle is intentionally long and slow:
 *
 *   0 – 20s      gas slowly fills the black frame (no stars)
 *   20 – 62s     first stars, nebulae and supernova flashes appear
 *   62 – 182s    the galaxy holds together (2 minutes)
 *   182 – 302s   everything fades back to black (2 minutes)
 *   ...          loop
 *
 * Every layer samples this timeline each frame so the phases stay in sync.
 */
export const TIMELINE = {
  gasIn: 20,
  formationStart: 20,
  formationEnd: 62,
  stableEnd: 182,
  fadeOut: 120,
} as const

export const CYCLE = TIMELINE.stableEnd + TIMELINE.fadeOut

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export function smootherstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * t * (t * (t * 6 - 15) + 10)
}

export interface TimelineSample {
  /** How visible the interstellar gas is, 0 → 1 */
  gas: number
  /** How far star formation has progressed, 0 → 1 */
  stars: number
  /** How far nebula formation has progressed, 0 → 1 */
  nebulae: number
  /** How bright the galactic core is, 0 → 1 */
  core: number
  /** Global opacity multiplier used during the long fade-out, 1 → 0 */
  fade: number
}

export function sampleTimeline(time: number): TimelineSample {
  const gas = smootherstep(0, TIMELINE.gasIn, time)
  const stars = smootherstep(TIMELINE.formationStart, TIMELINE.formationEnd, time)
  const nebulae = smootherstep(
    TIMELINE.formationStart + 6,
    TIMELINE.formationEnd + 8,
    time,
  )
  const core = smootherstep(
    TIMELINE.formationStart + 10,
    TIMELINE.formationEnd + 16,
    time,
  )
  const fade =
    1 - smootherstep(TIMELINE.stableEnd, TIMELINE.stableEnd + TIMELINE.fadeOut, time)

  return { gas, stars, nebulae, core, fade }
}

/** Frozen at the middle of the stable phase for prefers-reduced-motion. */
export const REDUCED_MOTION_TIME = (TIMELINE.formationEnd + TIMELINE.stableEnd) / 2

export function getCycleTime(elapsed: number, reducedMotion: boolean) {
  return reducedMotion ? REDUCED_MOTION_TIME : elapsed % CYCLE
}
