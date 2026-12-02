import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import LineSidebar from '../components/reactbits/LineSidebar'
import { HeroScene } from '../components/HeroScene'
import { TechLogos } from '../components/TechLogos'
import { CvLink, ProjectText, ProjectVisual, Stack, TextLink } from '../components/ui'
import { education, email, intro, jobs, links, nav, projects, skills, type Lang, type Text } from '../content'
import { useActiveSection } from '../hooks/useActiveSection'
import { tr } from '../lang'

const sectionIds = nav.map((item) => item.id)

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 pb-24 sm:pb-32">
      <h2 id={`${id}-title`} className="title mb-8 text-2xl sm:text-3xl">{title}</h2>
      {children}
    </section>
  )
}

/** A row with a short label on the left and its content on the right. */
function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-t border-line py-7 md:grid-cols-[10rem_minmax(0,1fr)]">
      <p className="text-soft tabular-nums">{label}</p>
      <div>{children}</div>
    </li>
  )
}

export function NormalMode({ lang }: { lang: Lang }) {
  const active = useActiveSection(sectionIds)
  const t = (text: Text) => tr(text, lang)

  return (
    <main id="main">
      <div className="hero relative isolate flex items-end overflow-hidden bg-black text-white">
        <HeroScene />
        <div className="frame pt-[24rem] pb-10 sm:pb-14 lg:pt-40">
          <h1 className="title text-[13.5vw] leading-none sm:text-[8.6vw] xl:text-[7rem]">Antonio Vitalic</h1>
          <div className="mt-7 grid items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,40rem)_auto] lg:justify-between">
            <div>
              <p className="text-xl font-semibold sm:text-2xl">Full Stack Developer</p>
              <p className="mt-3 text-lg leading-relaxed text-pretty text-white/85">{t(intro)}</p>
            </div>
            <p className="flex flex-wrap gap-x-7 gap-y-3 text-lg">
              <TextLink href={links.linkedin}>LinkedIn</TextLink>
              <TextLink href={links.github}>GitHub</TextLink>
              <CvLink lang={lang} />
            </p>
          </div>
        </div>
      </div>

      <TechLogos label={t({ es: 'Tecnologías que he usado', en: 'Technologies I have used' })} />

      <div className="frame pt-20 sm:pt-28 xl:grid xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-20">
        <div className="hidden xl:block">
          <div className="sticky top-24">
            <LineSidebar
              items={nav.map((item) => ({ id: item.id, label: t(item.label) }))}
              label={t({ es: 'Secciones', en: 'Sections' })}
              active={active}
              accentColor="var(--accent)"
              textColor="var(--soft)"
              markerColor="var(--strong)"
              showIndex={false}
              markerLength={32}
              markerGap={16}
              maxShift={10}
              itemGap={18}
              fontSize={1}
            />
          </div>
        </div>

        <div className="min-w-0">
          <Section id="projects" title={t({ es: 'Proyectos', en: 'Projects' })}>
            {projects.map((project) => {
              const visual = project.id === 'mapa' || project.id === 'mandelbrot'
              return (
                <article key={project.id} className="border-t border-line py-10 sm:py-14">
                  <header className="mb-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                    <h3 className="title text-xl text-balance sm:text-2xl">{t(project.title)}</h3>
                    <p className="text-soft">{t(project.meta)}</p>
                  </header>
                  <div className={`grid gap-x-12 gap-y-9 ${visual ? 'lg:grid-cols-[5fr_6fr]' : 'lg:grid-cols-[6fr_5fr]'}`}>
                    <div className="grid content-start gap-5">
                      <ProjectText project={project} lang={lang} />
                      {visual && <ProjectFacts project={project} lang={lang} />}
                    </div>
                    {visual ? <ProjectVisual id={project.id} lang={lang} /> : <div><ProjectFacts project={project} lang={lang} /></div>}
                  </div>
                </article>
              )
            })}
          </Section>

          <Section id="experience" title={t({ es: 'Experiencia', en: 'Experience' })}>
            <ol>
              {jobs.map((job) => (
                <Row key={job.org} label={t(job.when)}>
                  <h3 className="text-xl font-semibold">{t(job.role)}</h3>
                  <p className="mt-0.5"><a href={job.href} className="text-link">{job.org}</a></p>
                  {job.body && <p className="mt-3 max-w-[42rem] text-pretty">{t(job.body)}</p>}
                </Row>
              ))}
            </ol>
          </Section>

          <Section id="background" title={t({ es: 'Formación y tecnologías', en: 'Education and skills' })}>
            <ul>
              {education.map((item) => (
                <Row key={item.when} label={item.when}>
                  <h3 className="text-xl font-semibold text-balance">{t(item.title)}</h3>
                  <p className="mt-0.5 text-soft">{item.org}{item.note && <>. {t(item.note)}.</>}</p>
                </Row>
              ))}
            </ul>
            <dl className="mt-16 grid gap-x-12 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <div key={t(group.title)}>
                  <dt className="font-semibold">{t(group.title)}</dt>
                  <dd className="mt-1 text-soft">{t(group.items)}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="contact" title={t({ es: 'Contacto', en: 'Contact' })}>
            <div className="border-t border-line pt-10">
              <p className="wide max-w-[40rem] text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-4xl">
                {t({ es: 'La mejor forma de contactarme es por correo.', en: 'The best way to reach me is by email.' })}
              </p>
              <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-lg">
                <TextLink href={`mailto:${email}`} icon={Mail}>{email}</TextLink>
                <TextLink href={links.linkedin}>LinkedIn</TextLink>
                <TextLink href={links.github}>GitHub</TextLink>
                <CvLink lang={lang} />
              </p>
            </div>
          </Section>
        </div>
      </div>

      <footer className="border-t border-line">
        <p className="frame flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 text-sm text-soft">
          <span>Antonio Vitalic, Santiago, Chile</span>
          <a href="/licenses.txt" className="underline-offset-4 hover:underline">{t({ es: 'Licencias', en: 'Licenses' })}</a>
        </p>
      </footer>
    </main>
  )
}

function ProjectFacts({ project, lang }: { project: (typeof projects)[number]; lang: Lang }) {
  return (
    <>
      <Stack items={project.stack} />
      {project.href && project.link && <p className="mt-4"><TextLink href={project.href}>{tr(project.link, lang)}</TextLink></p>}
    </>
  )
}
