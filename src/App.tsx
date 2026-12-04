import { Briefcase, Gamepad2, Moon, Sun } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { MobileMenu } from './components/MobileMenu'
import { links, nav, type Lang, type Text } from './content'
import { useKonamiCode } from './hooks/useKonamiCode'
import { store, tr } from './lang'
import { NormalMode } from './modes/NormalMode'

// The game loads only when someone opens it.
const GameMode = lazy(() => import('./modes/GameMode'))

type Mode = 'normal' | 'game'

/** Updates the address only if the link already chose this option. */
function syncUrl(key: string, value: string) {
  const url = new URL(location.href)
  if (!url.searchParams.has(key)) return
  url.searchParams.set(key, value)
  history.replaceState(null, '', url)
}

const modes = [
  { id: 'normal', label: 'Normal', Icon: Briefcase },
  { id: 'game', label: { es: 'Juego', en: 'Game' }, Icon: Gamepad2 },
] as const

export default function App() {
  const root = document.documentElement
  const [lang, setLang] = useState<Lang>(() => (root.lang === 'es' ? 'es' : 'en'))
  const [dark, setDark] = useState(() => root.classList.contains('dark'))
  const [mode, setMode] = useState<Mode>(() => (root.dataset.mode === 'game' ? 'game' : 'normal'))
  const game = mode === 'game'
  const t = (text: Text) => tr(text, lang)

  useEffect(() => { root.lang = lang }, [root, lang])
  useKonamiCode(() => open(links.secret, '_blank', 'noopener,noreferrer'))
  useEffect(() => { root.classList.toggle('dark', dark) }, [root, dark])
  useEffect(() => { root.dataset.mode = mode }, [root, mode])

  const chooseLang = (value: Lang) => {
    setLang(value)
    store.set('lang', value)
    syncUrl('lang', value)
  }
  // The mode is not saved: every visit starts in normal mode unless the link says otherwise.
  const chooseMode = (value: Mode) => {
    if (value === mode) return
    setMode(value)
    syncUrl('mode', value)
    history.replaceState(null, '', location.pathname + location.search)
    scrollTo({ top: 0, behavior: 'instant' })
  }
  const toggleTheme = () => {
    store.set('theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }

  const languages = (
    <div role="group" aria-label="Idioma / Language" className="flex rounded-[3px] border border-line p-0.5">
      {(['en', 'es'] as const).map((value) => (
        <button
          key={value}
          type="button"
          lang={value}
          aria-label={value === 'es' ? 'Español' : 'English'}
          aria-pressed={lang === value}
          onClick={() => chooseLang(value)}
          className="rounded-[2px] px-2 py-1 text-sm text-soft uppercase aria-pressed:bg-chip aria-pressed:text-ink"
        >
          {value}
        </button>
      ))}
    </div>
  )
  const theme = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t({ es: 'Usar tema claro', en: 'Use light theme' }) : t({ es: 'Usar tema oscuro', en: 'Use dark theme' })}
      className="grid size-9 place-items-center rounded-[3px] border border-line transition-colors hover:bg-card"
    >
      {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  )

  return (
    <>
      <a href="#main" className="sr-only z-50 bg-ink px-4 py-2 text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t({ es: 'Ir al contenido', en: 'Skip to content' })}
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-page">
        <div className="frame flex min-h-16 items-center gap-2 sm:gap-4">
          <a href="#main" className="title mr-auto text-sm whitespace-nowrap">
            <span className="max-[359px]:hidden">Antonio </span>Vitalic
          </a>
          {!game && (
            <nav aria-label={t({ es: 'Secciones', en: 'Sections' })} className="hidden gap-5 md:flex xl:hidden">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="text-sm text-soft transition-colors hover:text-ink">{t(item.label)}</a>
              ))}
            </nav>
          )}
          <div role="group" aria-label={t({ es: 'Modo del sitio', en: 'Site mode' })} className="flex rounded-[3px] border border-line p-0.5">
            {modes.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => chooseMode(id)}
                className="flex items-center gap-1.5 rounded-[2px] px-2 py-1 text-sm text-soft aria-pressed:bg-chip aria-pressed:text-ink"
              >
                <Icon size={15} aria-hidden="true" />
                <span className="max-lg:sr-only">{t(label)}</span>
              </button>
            ))}
          </div>
          {game ? languages : (
            <>
              <div className="hidden items-center gap-2 md:flex">{languages}{theme}</div>
              <MobileMenu lang={lang}>{languages}{theme}</MobileMenu>
            </>
          )}
        </div>
      </header>

      {game ? (
        <Suspense fallback={<p role="status" className="frame py-10">{t({ es: 'Cargando el modo juego…', en: 'Loading game mode…' })}</p>}>
          <GameMode lang={lang} />
        </Suspense>
      ) : <NormalMode lang={lang} />}
    </>
  )
}
