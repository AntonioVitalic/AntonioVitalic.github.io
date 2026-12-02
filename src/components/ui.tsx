import { ArrowUpRight, Download, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cv, mandelbrot, type Lang, type Project } from '../content'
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

export function TextLink({ href, children, icon: Icon = ArrowUpRight, download }: { href: string; children: ReactNode; icon?: LucideIcon; download?: boolean }) {
  return (
    <a href={href} download={download || undefined} className="text-link [overflow-wrap:anywhere]">
      {children}{' '}
      <Icon size={17} aria-hidden="true" className="inline align-[-0.15em]" />
    </a>
  )
}

/** Downloads the public CV in the page's language. */
export function CvLink({ lang }: { lang: Lang }) {
  return <TextLink href={cv[lang]} icon={Download} download>{tr({ es: 'Descargar CV', en: 'Download resume' }, lang)}</TextLink>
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
