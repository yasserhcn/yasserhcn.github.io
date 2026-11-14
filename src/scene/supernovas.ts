import { spiralArmPoint } from './galaxy'
import { gaussian, hexToRgb, mulberry32, type Rgb, type Rng } from './random'
import { TIMELINE } from './timeline'

export interface SupernovaEvent {
  time: number
  duration: number
  brightness: number
  size: number
  seed: number
  position: [number, number, number]
  color: Rgb
}

const COOL: Rgb = hexToRgb('#cfe2ff')
const WARM: Rgb = hexToRgb('#ffd9b0')

function makeEvent(time: number, rng: Rng, forming: boolean): SupernovaEvent {
  const radius = 1.4 + Math.pow(rng(), 0.85) * 7
  const point = spiralArmPoint(rng, radius)
  const warm = rng() < 0.22

  return {
    time,
    duration: 2.4 + rng() * 2.2,
    brightness: (forming ? 0.42 : 0.3) + rng() * 0.32,
    size: (forming ? 0.7 : 0.85) + rng() * 0.6,
    seed: rng() * 10,
    position: [point.x, gaussian(rng) * 0.16, point.z],
    color: warm ? WARM : COOL,
  }
}

/**
 * Deterministic schedule of supernova flashes. There are more while the galaxy
 * is forming, then only occasional distant events once it has settled.
 */
export function createSupernovas(): SupernovaEvent[] {
  const rng = mulberry32(0x5e4f00d)
  const events: SupernovaEvent[] = []

  let time = TIMELINE.formationStart + 3
  while (time < TIMELINE.formationEnd - 2) {
    events.push(makeEvent(time, rng, true))
    time += 2.6 + rng() * 3.4
  }

  time = TIMELINE.formationEnd + 7
  while (time < TIMELINE.stableEnd - 4) {
    events.push(makeEvent(time, rng, false))
    time += 8 + rng() * 15
  }

  return events
}
