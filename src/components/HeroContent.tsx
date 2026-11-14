export function HeroContent() {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="hero-rise max-w-3xl text-balance bg-gradient-to-b from-white via-white/90 to-white/35 bg-clip-text text-5xl font-semibold tracking-tight text-transparent drop-shadow-[0_2px_30px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl">
        Your Title Here
      </h1>
      <p className="hero-rise-delayed mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/65 drop-shadow-[0_1px_18px_rgba(0,0,0,0.95)] sm:text-lg">
        This is a placeholder subtitle. Replace it with a short line that
        introduces your product, project, or idea.
      </p>
    </div>
  )
}
