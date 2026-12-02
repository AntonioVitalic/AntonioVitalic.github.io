import Waves from './reactbits/Waves'

/** Decorative lines behind the introduction. They only move when the mouse does. */
export function HeroScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Waves
        lineColor="#b5b5b0"
        accentColor="#e8b873"
        spacing={15}
        rotation={-24}
        amplitude={44}
        scale={1.5}
        speed={0}
        variation={3}
        mouseRadius={200}
        mouseStrength={0.45}
        bounce={0}
        clickRipple={false}
        intro={false}
        opacity={0.85}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent lg:bg-linear-to-tr lg:from-15% lg:via-50%" />
    </div>
  )
}
