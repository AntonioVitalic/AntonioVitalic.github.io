import {
  siDjango, siDocker, siFlask, siMysql, siNeo4j, siNextdotjs, siPostgresql,
  siPython, siPytorch, siReact, siTailwindcss, siTensorflow, siTypescript,
} from 'simple-icons'
import LogoLoop from './reactbits/LogoLoop'

const icons = [
  siPython, siDjango, siReact, siNextdotjs, siTypescript, siPostgresql, siNeo4j,
  siDocker, siTailwindcss, siFlask, siMysql, siPytorch, siTensorflow,
]

const logos = icons.map((icon) => ({
  node: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[1em]">
      <path d={icon.path} />
    </svg>
  ),
  title: icon.title,
  ariaLabel: icon.title,
}))

export function TechLogos({ label }: { label: string }) {
  return (
    <div className="border-b border-line py-9 text-soft">
      <LogoLoop
        logos={logos}
        ariaLabel={label}
        speed={38}
        logoHeight={30}
        gap={72}
        hoverSpeed={0}
        draggable={false}
        intro={false}
        fadeOutColor="var(--page)"
      />
    </div>
  )
}
