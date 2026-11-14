import { useEffect, useState } from 'react'
import { GalaxyCanvas } from './components/GalaxyCanvas'
import { HeroContent } from './components/HeroContent'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <main className="relative isolate min-h-svh w-full overflow-hidden bg-black">
      <GalaxyCanvas reducedMotion={reducedMotion} />

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-black/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.72)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-6">
        <HeroContent />
      </div>
    </main>
  )
}
