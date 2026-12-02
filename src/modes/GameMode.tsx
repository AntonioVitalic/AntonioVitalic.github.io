import { ArrowLeft, Download, Mail } from 'lucide-react'
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import Galaxy from '../components/reactbits/Galaxy'
import TargetCursor from '../components/reactbits/TargetCursor'
import ParticleSaturn from '../components/originkit/ParticleSaturn'
import { TechSky } from '../components/TechSky'
import { ProjectText, ProjectVisual, Stack, TextLink } from '../components/ui'
import { cv, education, email, jobs, links, nav, projects, skills, type Lang, type Text } from '../content'
import { tr } from '../lang'

const delay = (seconds: number) => ({ '--delay': `${seconds}s` }) as CSSProperties
const action = 'slant inline-flex items-center gap-2 px-6 py-3.5 font-semibold'

/* The orbit has the same tilt as the planet's rings, in degrees. The map measures 190 x 120. */
const tilt = 23
const orbit = { rx: 74, ry: 74 * Math.sin((tilt * Math.PI) / 180), angle: 17 }
const turn = (orbit.angle * Math.PI) / 180
/** The position of an angle on the orbit, in percentages of the map. */
const placeAt = (degrees: number) => {
  const a = (degrees * Math.PI) / 180
  const x = orbit.rx * Math.cos(a)
  const y = orbit.ry * Math.sin(a)
  const left = 95 + x * Math.cos(turn) - y * Math.sin(turn)
  const top = 60 + x * Math.sin(turn) + y * Math.cos(turn)
  return { left: `${(left / 190) * 100}%`, top: `${(top / 120) * 100}%` }
}
const places = [205, 325, 45, 125].map(placeAt)
// The secret destination appears at the top of the orbit after exploring the other four.
const secretPlace = placeAt(265)

export default function GameMode({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState(0)
  const [view, setView] = useState<number | null>(null)
  const [travelling, setTravelling] = useState(false)
  const [visited, setVisited] = useState<ReadonlySet<string>>(new Set())
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  const timer = useRef(0)
  const t = (text: Text) => tr(text, lang)
  const complete = visited.size === nav.length

  const choose = (index: number) => {
    const next = (index + nav.length) % nav.length
    setSelected(next)
    items.current[next]?.focus({ preventScroll: true })
  }
  const open = (index: number) => {
    if (travelling) return
    setSelected(index)
    setTravelling(true)
    const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550
    timer.current = window.setTimeout(() => {
      setTravelling(false)
      setVisited((current) => new Set(current).add(nav[index].id))
      setView(index)
      scrollTo({ top: 0, behavior: 'instant' })
    }, wait)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  // Moves the focus after each trip, but not on the first load.
  useEffect(() => {
    if (!started.current) {
      started.current = true
      return
    }
    // Each view starts at the top, also when coming back to the map.
    scrollTo({ top: 0, behavior: 'instant' })
    if (view === null) items.current[selected]?.focus({ preventScroll: true })
    else heading.current?.focus({ preventScroll: true })
    // The selected item doesn't change while a destination is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || travelling) return
      if (view !== null) {
        if (event.key === 'Escape') setView(null)
        return
      }
      // Leaves the controls in the header with their usual keys.
      const target = event.target as HTMLElement
      const onMap = target === document.body || items.current.includes(target as HTMLButtonElement)
      if (!onMap) return
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') choose(selected + 1)
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') choose(selected - 1)
      else if (event.key === 'Enter' && target === document.body) open(selected)
      else return
      event.preventDefault()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 -z-20">
        <Galaxy travelling={travelling} clickWarp={false} mouseRepulsion={false} starSpeed={0.35} density={0.85} layers={3} glowIntensity={0.18} flareIntensity={0.4} rotationSpeed={0.015} dpr={0.75} />
      </div>
      {/* The normal cursor stays visible because it doesn’t wait for each frame. */}
      <TargetCursor targetSelector="a, button" spinDuration={0} hoverDuration={0.12} hideDefaultCursor={false} dotSize={0} showLabel={false} />

      {view === null ? (
        <main id="main" className={`deck relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden transition-opacity duration-500 ${travelling ? 'opacity-0' : ''}`}>
          <div className="frame grid min-h-[calc(100dvh-4rem)] content-start gap-12 pt-2 pb-10 lg:grid-cols-[0.92fr_1fr] lg:content-center lg:items-center lg:gap-10 lg:py-8">
            <div className="@container relative mx-auto aspect-[19/12] w-[min(100%,max(18.5rem,52dvh))] lg:order-2 lg:w-full" aria-hidden="true">
              <div className="pointer-events-none absolute inset-0">
                <ParticleSaturn tilt={tilt} roll={-orbit.angle} coreColor="#7f9fe8" ringColor="#ffc46b" density={11} particleSize={9} glow={10} spinSpeed={3} sizePercent={94} />
              </div>
              <svg viewBox="0 0 190 120" className="absolute inset-0 size-full overflow-visible">
                <ellipse
                  cx="95" cy="60" rx={orbit.rx} ry={orbit.ry}
                  transform={`rotate(${orbit.angle} 95 60)`}
                  fill="none" stroke="#ffffff70" strokeWidth="1.5" strokeDasharray="3 7" vectorEffect="non-scaling-stroke"
                />
              </svg>
              {nav.map((item, i) => (
                // The list has the same buttons, so the keyboard and screen readers skip these.
                <button
                  key={item.id}
                  type="button"
                  tabIndex={-1}
                  onMouseDown={(event) => event.preventDefault()}
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSelected(i) }}
                  onClick={() => open(i)}
                  data-label={i < 2 ? 'above' : 'below'}
                  className={`map-point ${selected === i ? 'text-star' : 'text-white'}`}
                  style={places[i]}
                >
                  <span className="grid size-11 place-items-center">
                    <span className={`size-3 rotate-45 ${visited.has(item.id) ? 'bg-star' : 'border-2 border-white bg-sky'}`} />
                  </span>
                  <span className="map-label">{t(item.label)}</span>
                </button>
              ))}
              <span className="orbit-marker pointer-events-none absolute size-0" style={places[selected]}>
                <span className="absolute -top-4 -left-4 size-8 rotate-45 border-2 border-star" />
              </span>
              {complete && (
                <a href={links.secret} target="_blank" rel="noreferrer" tabIndex={-1} data-label="above" className="map-point secret text-star" style={secretPlace}>
                  <span className="grid size-11 place-items-center">
                    <span className="size-3 rotate-45 bg-star" />
                  </span>
                  <span className="map-label">???</span>
                </a>
              )}
            </div>

            <div className="min-w-0">
              <h1 className="enter text-lg font-semibold">Antonio Vitalic, Full Stack Developer</h1>
              <p id="game-help" className="enter mt-1.5 text-white/90" style={delay(0.05)}>{t({ es: 'Elige un destino para explorar.', en: 'Choose a destination to explore.' })}</p>

              <nav aria-labelledby="game-help" className="mt-5 sm:mt-7">
                <ul className="grid gap-1 sm:gap-1.5">
                  {nav.map((item, i) => (
                    <li key={item.id} className="enter" style={{ ...delay(0.1 + i * 0.06), marginLeft: `${i * 0.5}rem` }}>
                      <button
                        ref={(node) => { items.current[i] = node }}
                        type="button"
                        data-selected={selected === i}
                        onFocus={() => setSelected(i)}
                        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSelected(i) }}
                        onClick={() => open(i)}
                        className="slant destination display px-4 py-2 text-left text-[clamp(1.65rem,8.4vw,3rem)] lg:text-[clamp(2.75rem,4.2vw,4rem)]"
                      >
                        {t(item.label)}
                        {visited.has(item.id) && <span className="sr-only">{t({ es: ', explorado', en: ', explored' })}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="enter mt-6 sm:mt-8" style={delay(0.4)}>
                <div className="flex gap-1.5 pl-1" aria-hidden="true">
                  {nav.map((item, i) => <span key={item.id} className={`h-2.5 w-10 -skew-x-12 ${i < visited.size ? 'bg-star' : 'bg-white/30'}`} />)}
                </div>
                <p role="status" className="mt-2.5 font-medium">
                  {complete
                    ? t({ es: '¡Mapa completo! Gracias por explorar.', en: 'Map complete! Thanks for exploring.' })
                    : t({ es: `Destinos explorados: ${visited.size} de ${nav.length}`, en: `Destinations explored: ${visited.size} of ${nav.length}` })}
                </p>
                {complete && (
                  <p className="enter mt-1.5">
                    <a href={links.secret} target="_blank" rel="noreferrer" className="text-link font-semibold text-star">
                      {t({ es: 'Desbloqueaste un destino secreto', en: 'You unlocked a secret destination' })}
                    </a>
                  </p>
                )}
                <p className="mt-4 hidden flex-wrap items-center gap-x-5 gap-y-2 text-sm pointer-fine:flex">
                  <Hint keys={['↑', '↓']}>{t({ es: 'Elegir', en: 'Choose' })}</Hint>
                  <Hint keys={['Enter']}>{t({ es: 'Viajar', en: 'Travel' })}</Hint>
                  <Hint keys={['Esc']}>{t({ es: 'Volver al mapa', en: 'Back to the map' })}</Hint>
                </p>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main id="main" key={nav[view].id} className="frame pt-6 pb-20 sm:pt-10">
          <button type="button" onClick={() => setView(null)} className={`${action} enter ml-1.5 py-2.5! text-sm text-[#071033] [--slant:#fff]`}>
            <ArrowLeft size={17} aria-hidden="true" />
            {t({ es: 'Volver al mapa', en: 'Back to the map' })}
          </button>
          <h1 ref={heading} tabIndex={-1} className="display enter mt-8 mb-9 text-[clamp(1.9rem,10vw,5rem)] outline-none sm:mb-12" style={delay(0.05)}>
            {t(nav[view].label)}
          </h1>
          <div className="enter" style={delay(0.12)}><Destination id={nav[view].id} lang={lang} /></div>
        </main>
      )}
    </>
  )
}

function Hint({ keys, children }: { keys: string[]; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      {keys.map((key) => <kbd key={key} className="min-w-6 rounded bg-white/20 px-1.5 py-0.5 text-center font-sans text-xs font-semibold">{key}</kbd>)}
      {children}
    </span>
  )
}

function Destination({ id, lang }: { id: string; lang: Lang }) {
  const t = (text: Text) => tr(text, lang)

  if (id === 'projects') {
    return (
      <Selector
        label={t({ es: 'Proyectos', en: 'Projects' })}
        entries={projects.map((project) => ({
          id: project.id,
          label: t(project.title),
          content: (
            <div className={project.id === 'mapa' || project.id === 'mandelbrot' ? 'grid gap-8 xl:grid-cols-2 xl:items-center' : ''}>
              <div className="flex min-w-0 flex-col gap-6">
                <header>
                  <p className="mb-2 text-sm text-soft">{t(project.meta)}</p>
                  <h2 className="display text-2xl text-balance sm:text-3xl">{t(project.title)}</h2>
                </header>
                <ProjectText project={project} lang={lang} />
                <Stack items={project.stack} />
                {project.href && project.link && <p className="font-semibold text-accent"><TextLink href={project.href}>{t(project.link)}</TextLink></p>}
              </div>
              <ProjectVisual id={project.id} lang={lang} />
            </div>
          ),
        }))}
      />
    )
  }

  if (id === 'experience') {
    return (
      <Selector
        label={t({ es: 'Experiencia', en: 'Experience' })}
        entries={jobs.map((job) => ({
          id: job.org,
          label: job.org,
          content: (
            <>
              <p className="mb-2 text-sm text-soft">{t(job.when)}</p>
              <h2 className="display text-2xl text-balance sm:text-3xl">{t(job.role)}</h2>
              <p className="mt-3"><a href={job.href} className="font-semibold text-accent underline-offset-4 hover:underline">{job.org}</a></p>
              {job.body && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty">{t(job.body)}</p>}
              {job.result && (
                <p className="mt-8">
                  <span className="display block text-7xl text-star">{job.result.value}</span>
                  <span className="mt-2 block font-medium">{t(job.result.label)}</span>
                </p>
              )}
            </>
          ),
        }))}
      />
    )
  }

  if (id === 'background') {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <ul className="panel grid content-start gap-8 bg-card p-7 sm:p-10">
          {education.map((item) => (
            <li key={item.when}>
              <p className="mb-1.5 font-semibold text-star">{item.when}</p>
              <h2 className="text-xl font-semibold tracking-tight text-balance">{t(item.title)}</h2>
              <p className="mt-1 text-soft">{item.org}{item.note && <>. {t(item.note)}.</>}</p>
            </li>
          ))}
        </ul>
        <dl className="panel grid content-start gap-8 bg-card p-7 sm:grid-cols-2 sm:p-10">
          {skills.map((group) => (
            <div key={t(group.title)}>
              <dt className="mb-1.5 text-lg font-semibold">{t(group.title)}</dt>
              <dd className="leading-relaxed text-soft">{t(group.items)}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-2 lg:mx-auto lg:w-[46rem]"><TechSky lang={lang} /></div>
      </div>
    )
  }

  return (
    <div className="panel bg-field p-7 sm:p-12">
      <h2 className="display text-[clamp(1.45rem,7.4vw,3.5rem)]">{t({ es: 'Conversemos', en: "Let's talk" })}</h2>
      <p className="mt-5 text-lg">
        {t({ es: 'La mejor forma de contactarme es por correo: ', en: 'The best way to reach me is by email: ' })}
        <a href={`mailto:${email}`} className="font-semibold [overflow-wrap:anywhere] underline underline-offset-4">{email}</a>
      </p>
      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-4 pl-1.5">
        <a href={`mailto:${email}`} className={`${action} text-[#071033] [--slant:var(--star)]`}>
          <Mail size={18} aria-hidden="true" />
          {t({ es: 'Escríbeme', en: 'Email me' })}
        </a>
        <a href={links.linkedin} className={`${action} [--slant:var(--page)]`}>LinkedIn</a>
        <a href={links.github} className={`${action} [--slant:var(--page)]`}>GitHub</a>
        <a href={cv[lang]} download className={`${action} [--slant:var(--page)]`}>
          <Download size={18} aria-hidden="true" />
          {t({ es: 'Descargar CV', en: 'Download resume' })}
        </a>
      </div>
    </div>
  )
}

/** Accessible tabs. The arrow keys, Home and End change the selection. */
function Selector({ label, entries }: { label: string; entries: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()

  const onKeyDown = (event: ReactKeyboardEvent) => {
    const last = entries.length - 1
    let next = active
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-7 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown} className="grid content-start gap-2 px-1.5">
        {entries.map((entry, i) => (
          <button
            key={entry.id}
            ref={(node) => { tabs.current[i] = node }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="slant px-5 py-3 text-left font-semibold [--slant:var(--card)] aria-selected:text-[#071033] aria-selected:[--slant:var(--star)]"
          >
            {entry.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} tabIndex={0} className="panel bg-card p-7 sm:p-10">
        <div key={entries[active].id} className="enter">{entries[active].content}</div>
      </div>
    </div>
  )
}
