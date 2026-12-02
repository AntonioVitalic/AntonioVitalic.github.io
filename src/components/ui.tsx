import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { mandelbrot, type Lang, type Project } from '../content'
import { tr } from '../lang'
import { MapaGraph } from './MapaGraph'

/** Plain text in normal mode and slanted labels in game mode. */
export function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="stack">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-link">
      {children}{' '}
      <ArrowUpRight size={17} aria-hidden="true" className="inline align-[-0.15em]" />
    </a>
  )
}

export function ProjectText({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <>
      <p className="text-pretty">{tr(project.body, lang)}</p>
      {project.points && (
        <ul className="points">
          {project.points.map((point) => <li key={tr(point, 'es')}>{tr(point, lang)}</li>)}
        </ul>
      )}
    </>
  )
}

/** The project's visual, when it has one. */
export function ProjectVisual({ id, lang }: { id: string; lang: Lang }) {
  if (id === 'mapa') return <MapaGraph lang={lang} />
  if (id === 'mandelbrot') {
    return (
      <img
        src="/mandelbrot-wii.jpg"
        alt={tr(mandelbrot.alt, lang)}
        width={796}
        height={634}
        loading="lazy"
        className="panel aspect-[796/492] h-auto w-full object-cover object-[50%_62.5%]"
      />
    )
  }
  return null
}
