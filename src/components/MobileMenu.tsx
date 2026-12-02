import { Menu, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { nav, type Lang } from '../content'
import { tr } from '../lang'

const iconButton = 'grid size-9 place-items-center rounded-[3px] border border-line'

/** Full-screen menu. The native dialog keeps focus inside and closes with Escape. */
export function MobileMenu({ lang, children }: { lang: Lang; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => ref.current?.close()

  useEffect(() => {
    const wide = matchMedia('(width >= 48rem)')
    const closeWhenWide = () => { if (wide.matches) close() }
    wide.addEventListener('change', closeWhenWide)
    return () => wide.removeEventListener('change', closeWhenWide)
  }, [])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={tr({ es: 'Abrir menú', en: 'Open menu' }, lang)}
        onClick={() => ref.current?.showModal()}
        className={iconButton}
      >
        <Menu size={18} aria-hidden="true" />
      </button>

      <dialog ref={ref} aria-label={tr({ es: 'Menú', en: 'Menu' }, lang)} className="menu">
        <div className="frame flex min-h-16 items-center justify-between">
          <div className="flex gap-2">{children}</div>
          <button type="button" aria-label={tr({ es: 'Cerrar menú', en: 'Close menu' }, lang)} onClick={close} className={iconButton}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={tr({ es: 'Secciones', en: 'Sections' }, lang)} className="frame mt-[8vh]">
          <ul>
            {nav.map((item) => (
              <li key={item.id} className="border-b border-line">
                <a href={`#${item.id}`} onClick={close} className="title block py-5 text-2xl">
                  {tr(item.label, lang)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  )
}
