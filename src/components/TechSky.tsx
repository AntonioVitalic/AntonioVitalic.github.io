import { useState } from 'react'
import { constellations, stars, type Lang, type Star } from '../content'
import { tr } from '../lang'

const names = Object.keys(stars) as Star[]

const labelPosition = {
  top: 'bottom-3 -translate-x-1/2',
  bottom: 'top-3 -translate-x-1/2',
  right: 'left-4 -translate-y-1/2',
} as const

/** Technologies drawn as stars. Each constellation joins the ones used in the same project. */
export function TechSky({ lang }: { lang: Lang }) {
  const [active, setActive] = useState('mapa')
  const current = constellations.find((c) => c.id === active) ?? constellations[0]
  const lit = new Set<Star>(current.edges.flat())

  return (
    <div className="panel bg-card text-white">
      <div className="relative aspect-[5/4] sm:aspect-[4/3]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          {current.edges.map(([a, b]) => (
            <line
              key={`${active}-${a}-${b}`}
              x1={stars[a].x} y1={stars[a].y} x2={stars[b].x} y2={stars[b].y}
              vectorEffect="non-scaling-stroke"
              className="sky-line"
            />
          ))}
        </svg>
        <ul>
          {names.map((name) => {
            const on = lit.has(name)
            return (
              <li
                key={name}
                className={`absolute size-0 text-xs font-medium transition-colors duration-300 sm:text-sm ${on ? 'text-white' : 'text-white/60'}`}
                style={{ left: `${stars[name].x}%`, top: `${stars[name].y}%` }}
              >
                <span className={`absolute -top-[5px] -left-[5px] size-2.5 rounded-full transition-all duration-300 ${on ? 'bg-star shadow-[0_0_14px_var(--star)]' : 'scale-75 bg-white/50'}`} />
                <span className={`absolute w-max ${labelPosition[stars[name].at]}`}>{stars[name].label}</span>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="relative px-6 pt-1 pb-6 sm:px-8 sm:pb-8">
        <p className="mb-3.5 text-sm text-white/80">
          {tr({ es: 'Tecnologías que usé en un mismo proyecto', en: 'Technologies I used in the same project' }, lang)}
        </p>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label={tr({ es: 'Elegir proyecto', en: 'Choose a project' }, lang)}>
          {constellations.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === active}
              onClick={() => setActive(c.id)}
              className="slant ml-1 px-4 py-2 text-sm font-semibold [--slant:var(--chip)] aria-pressed:text-[#04102b] aria-pressed:[--slant:var(--star)]"
            >
              {tr(c.label, lang)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
