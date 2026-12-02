import type { Lang } from '../content'
import { tr } from '../lang'

/** Relationship names match the ones used in the project's Neo4j queries. */
const nodes = [
  { label: { es: 'Autor', en: 'Author' }, rel: 'CREADO_POR' },
  { label: { es: 'Colección', en: 'Collection' }, rel: 'PERTENECE_A' },
  { label: { es: 'Tipología', en: 'Type' }, rel: 'TIENE_TIPOLOGIA' },
  { label: { es: 'País', en: 'Country' }, rel: 'PROCEDENTE_DE' },
  { label: { es: 'Imagen', en: 'Image' }, rel: 'TIENE_IMAGEN' },
]

export function MapaGraph({ lang }: { lang: Lang }) {
  return (
    <figure className="panel @container flex flex-col justify-center bg-(--graph,var(--card)) px-5 py-7 sm:p-9">
      <div className="grid items-center @min-[26rem]:grid-cols-[auto_minmax(0,1fr)]">
        <div className="w-fit rounded-[3px] bg-accent px-5 py-3 font-semibold text-on-accent">{tr({ es: 'Pieza', en: 'Piece' }, lang)}</div>
        <ul className="ml-7 grid min-w-0 gap-3 border-l-2 border-strong pt-4 pb-1 @min-[26rem]:ml-6 @min-[26rem]:pt-1">
          {nodes.map((n) => (
            <li key={n.rel} className="flex min-w-0 items-center gap-2.5">
              <span className="h-0.5 w-3 shrink-0 bg-strong @min-[26rem]:w-5" aria-hidden="true" />
              <div className="flex min-w-0 flex-1 flex-col items-start gap-1 @min-[19rem]:flex-row @min-[19rem]:items-center @min-[19rem]:gap-2.5">
                <code className="text-[0.7rem] text-soft">{n.rel}</code>
                <span className="hidden h-0.5 min-w-2 flex-1 bg-strong @min-[19rem]:block" aria-hidden="true" />
                <span className="rounded-[3px] bg-chip px-3 py-1.5 text-sm font-semibold">{tr(n.label, lang)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-6 pl-1 text-sm text-soft">
        {tr({ es: 'Vista simplificada de las relaciones en Neo4j', en: 'Simplified view of the Neo4j relationships' }, lang)}
      </figcaption>
    </figure>
  )
}
