import { useEffect, useState, type ReactNode } from 'react'
import { publicProjects, type Project } from './projects'
import Diagram from './Diagram'

const profile = {
  name: 'Junal Chowdhury Gomez',
  email: 'chowdhurygomezjunaljohir@gmail.com',
  github: 'https://github.com/JunalChowdhuryG',
  linkedin: 'https://www.linkedin.com/in/junal-chowdhury-g/',
  certificate: 'https://app.aluracursos.com/program/certificate/9824475c-66b1-40d3-bddd-3ca67990e750',
  cv: `${import.meta.env.BASE_URL}CV_Junal_Chowdhury_Gomez.pdf`,
  // Completa estos dos campos cuando los confirmes; mientras esten vacios no se muestran.
  languages: '',
  availability: '',
}

const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  external: <path d="M7 17 17 7M7 7h10v10"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  school: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v7"/></>,
  award: <><circle cx="12" cy="9" r="5"/><path d="m8 13-2 7 6-3 6 3-2-7"/></>,
  language: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></>,
  file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4m-9 5h6m-6 4h6"/></>,
  code: <path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16"/>,
  graph: <><rect x="3" y="8" width="6" height="8" rx="1"/><rect x="15" y="2.5" width="6" height="6" rx="1"/><rect x="15" y="15.5" width="6" height="6" rx="1"/><path d="M9 12h3m3-6.5h-1a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/></>,
  github: <path d="M9 19c-4 1-4-2-6-2m12 4v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6-1.5 6-6A4.7 4.7 0 0 0 19 5.2a4.4 4.4 0 0 0-.1-3.4s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-6 0C6.3 1.4 5.1 1.8 5.1 1.8A4.4 4.4 0 0 0 5 5.2a4.7 4.7 0 0 0-1.2 3.3c0 4.5 3 5.7 6 6A3.4 3.4 0 0 0 9 17.1V21"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6m0-8v.1m4 7.9v-6m0 2.5a2.5 2.5 0 0 1 5 0V16"/></>,
}

function Icon({ name, size = 'size-5' }: { name: keyof typeof paths; size?: string }) {
  return <svg aria-hidden="true" className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-copy transition-colors hover:border-accent hover:text-accent'
const primary = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-accent px-4 text-sm font-bold text-base transition-colors hover:bg-accent-hover'

function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return <div>
    <p className="flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[.15em] text-accent"><span aria-hidden="true">{number} /</span> {label}</p>
    <h2 className="mt-2 text-3xl font-semibold tracking-[-.045em] sm:text-[2.5rem]">{title}</h2>
  </div>
}

function Fact({ icon, label, children }: { icon: keyof typeof paths; label: string; children: ReactNode }) {
  return <div className="flex items-center gap-3 py-3">
    <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent-line bg-accent-tint text-accent"><Icon name={icon} size="size-[18px]"/></div>
    <div className="min-w-0 flex-1"><dt className="text-sm text-muted">{label}</dt><dd className="text-sm font-semibold text-copy">{children}</dd></div>
  </div>
}

function SocialLinks({ cvReady = false, includeCv = false }: { cvReady?: boolean; includeCv?: boolean }) {
  return <div className="flex flex-wrap gap-2">
    <a className={outline} href={`mailto:${profile.email}`}><Icon name="mail" size="size-4"/> Correo</a>
    <a className={outline} href={profile.linkedin}><Icon name="linkedin" size="size-4"/> LinkedIn</a>
    <a className={outline} href={profile.github}><Icon name="github" size="size-4"/> GitHub</a>
    {includeCv && cvReady && <a className={outline} href={profile.cv}><Icon name="file" size="size-4"/> CV en PDF</a>}
  </div>
}

function Hero({ cvReady }: { cvReady: boolean }) {
  return <section className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:py-[62px]" aria-labelledby="hero-title">
    <div>
      <p className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-tint px-3 py-1.5 font-mono text-sm tracking-wide text-accent"><span className="size-2 rounded-full bg-accent" aria-hidden="true"/> PORTAFOLIO TÉCNICO</p>
      <h1 id="hero-title" className="mt-5 max-w-[12ch] text-[clamp(2.8rem,6vw,5.25rem)] leading-[.99] font-semibold tracking-[-.065em]">Junal Chowdhury <span className="text-accent">Gomez<span aria-hidden="true">.</span></span></h1>
      <p className="mt-5 text-lg font-medium sm:text-xl">Estudiante de Ciencias de la Computación · UNI</p>
      <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-muted">Me enfoco en ingeniería de software, sistemas distribuidos y DataOps. Construyo sistemas con resultados medidos y limitaciones documentadas.</p>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Icon name="pin" size="size-4"/> Lima, Perú{profile.availability && <><span aria-hidden="true" className="text-accent">·</span> {profile.availability}</>}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className={primary} href="#proyectos">Ver proyectos <Icon name="arrow" size="size-4"/></a>
        <a className={outline} href="#contacto">Conversemos <Icon name="external" size="size-4"/></a>
      </div>
    </div>
    <aside aria-labelledby="facts-title" className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
        <h2 id="facts-title" className="font-mono text-sm font-semibold tracking-wide text-copy"><span className="mr-2 text-accent">~/</span> Datos rápidos</h2>
        <div className="flex gap-1.5" aria-hidden="true"><span className="size-2 rounded-full bg-line"/><span className="size-2 rounded-full bg-accent-line"/><span className="size-2 rounded-full bg-accent"/></div>
      </div>
      <dl className="divide-y divide-line px-5 sm:px-6">
        <Fact icon="school" label="Estudios">Ciencias de la Computación · UNI <span className="text-muted font-normal">(en curso)</span></Fact>
        <Fact icon="award" label="Certificación"><a href={profile.certificate} className="inline-flex min-h-11 -my-2.5 items-center gap-1 underline decoration-accent-line underline-offset-4 hover:text-accent">Oracle Next Education G7 <Icon name="external" size="size-4"/></a></Fact>
        {profile.languages && <Fact icon="language" label="Idiomas">{profile.languages}</Fact>}
        {cvReady && <Fact icon="file" label="Currículum"><a className="inline-flex min-h-11 -my-2.5 items-center gap-1 underline underline-offset-4 hover:text-accent" href={profile.cv}>Abrir CV en PDF <Icon name="external" size="size-4"/></a></Fact>}
      </dl>
      <div className="border-t border-line px-5 py-4 sm:px-6"><SocialLinks/></div>
    </aside>
  </section>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
    <a href={`#proyecto/${project.slug}/arquitectura`} aria-label={`Ver diagrama de ${project.title}`} className="group flex min-h-[104px] items-center gap-3 border-b border-line bg-base bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-size-[16px_16px] px-5 py-4 focus-visible:-outline-offset-2 sm:gap-4 sm:px-6">
      <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-accent-line bg-accent-tint text-accent"><Icon name="graph" size="size-6"/></span>
      <span className="min-w-0 rounded-md bg-base px-2 py-1">
        <span className="block font-mono text-xs tracking-widest text-muted uppercase">Mermaid</span>
        <span className="block text-base font-semibold text-copy group-hover:text-accent">Ver diagrama de arquitectura</span>
      </span>
      <Icon name="external" size="ml-auto size-5 text-accent"/>
    </a>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-sm text-accent">{project.area}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-success-line bg-success-tint px-2.5 py-1 text-xs text-success"><span aria-hidden="true" className="size-1.5 rounded-full bg-success"/>{project.status}</span>
      </div>
      <h3 className="mt-2 text-[1.75rem] font-semibold tracking-[-.04em]">{project.title}</h3>
      <p className="mt-1 text-base leading-relaxed text-muted">{project.problem}</p>
      <div className="mt-5 border-t border-line pt-4">
        <p className="font-mono text-3xl font-semibold tracking-tight text-accent">{project.metric.value} <span className="text-base font-medium tracking-normal">{project.metric.unit}</span></p>
        <p className="mt-1 text-sm text-muted">{project.metric.context}</p>
        <p className="mt-1 text-sm text-muted">{project.metric.environment}</p>
      </div>
      <ul aria-label={`Tecnologías de ${project.title}`} className="mt-5 mb-4 flex flex-wrap gap-1.5">{project.tags.map(tag => <li key={tag} className="rounded-md border border-line bg-base px-2 py-1 text-xs text-copy">{tag}</li>)}</ul>
      <a className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-accent hover:underline" href={`#proyecto/${project.slug}`}>Ver caso de estudio <Icon name="arrow" size="size-4"/><span className="sr-only"> de {project.title}</span></a>
    </div>
  </article>
}

function Projects() {
  const [filter, setFilter] = useState('')
  const [all, setAll] = useState(false)
  const featured = publicProjects.filter(project => project.featured).slice(0, 4)
  const listing = all ? publicProjects : (featured.length ? featured : publicProjects.slice(0, 4))
  const tags = [...new Set(publicProjects.flatMap(project => project.tags))].sort()
  const visible = listing.filter(project => !filter || project.tags.includes(filter))
  return <section id="proyectos" className="scroll-mt-6 border-t border-line py-10 sm:py-12">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><SectionHeading number="01" label="Trabajo seleccionado" title={all ? 'Todos los proyectos' : 'Proyectos destacados'}/><p className="mt-2 text-base text-muted">Casos de estudio con demos, mediciones y decisiones documentadas.</p></div>
      <div className="flex flex-wrap items-center gap-3">
        {publicProjects.length > listing.length || all ? <button className={outline} type="button" aria-pressed={all} onClick={() => { setAll(!all); setFilter('') }}>{all ? 'Ver destacados' : 'Ver todos los proyectos'}</button> : null}
        {all && publicProjects.length > 6 && <label className="flex flex-wrap items-center gap-2 text-sm text-copy">Tecnología <select className={`${outline} bg-surface`} value={filter} onChange={event => setFilter(event.target.value)}><option value="">Todas</option>{tags.map(tag => <option key={tag}>{tag}</option>)}</select></label>}
        <span aria-live="polite" className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-sm text-muted">{String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'proyecto' : 'proyectos'}</span>
      </div>
    </div>
    {visible.length ? <div className="grid gap-5 md:grid-cols-2">{visible.map(project => <ProjectCard key={project.slug} project={project}/>)}</div> : <p className="rounded-xl border border-line bg-surface p-5 text-muted">No hay proyectos para mostrar.</p>}
  </section>
}

const skills = [
  { name: 'Lenguajes y backend', tags: ['Java', 'Spring Boot'] },
  { name: 'Datos y mensajería', tags: ['Redis', 'PostgreSQL', 'Kafka', 'RabbitMQ'] },
  { name: 'Infraestructura y observabilidad', tags: ['Docker', 'Prometheus'] },
]

function Skills() {
  return <section id="habilidades" className="scroll-mt-6 border-t border-line py-10 sm:py-12">
    <SectionHeading number="02" label="Tecnologías" title="Habilidades en práctica"/>
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      {skills.map(group => <div key={group.name} className="min-w-0 rounded-xl border border-line bg-surface p-5">
        <h3 className="text-base font-semibold">{group.name}</h3>
        <div className="mt-3 flex flex-wrap gap-2">{group.tags.map(tag => {
          const project = publicProjects.find(item => item.tags.includes(tag))
          return project && <a key={tag} className={`${outline} px-3`} href={`#proyecto/${project.slug}`} aria-label={`${tag} en ${project.title}`}>{tag}<Icon name="external" size="size-4"/></a>
        })}</div>
      </div>)}
    </div>
  </section>
}

function Evidence() {
  return <section className="border-t border-line py-10 sm:py-12">
    <SectionHeading number="03" label="Evidencia técnica" title="Cómo trabajo"/>
    <div className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface px-5 sm:px-6">
      {publicProjects.slice(0, 4).map(project => <div className="flex flex-wrap items-center justify-between gap-x-5 py-3" key={project.slug}>
        <h3 className="text-base font-semibold">{project.title}</h3>
        <div className="flex flex-wrap gap-x-5 text-sm text-accent">
          {[[project.links.ci, 'Pruebas en CI'], [project.links.readme, 'README'], [project.links.adr, 'Decisión de arquitectura']].map(([href, label]) => <a key={label} className="inline-flex min-h-11 items-center gap-1 hover:underline" href={href} aria-label={`${label} de ${project.title}`}>{label} <Icon name="external" size="size-4"/></a>)}
        </div>
      </div>)}
    </div>
  </section>
}

function Contact({ cvReady }: { cvReady: boolean }) {
  return <section id="contacto" className="scroll-mt-6 pb-12">
    <div className="rounded-2xl border border-accent-line bg-surface p-6 sm:p-9">
      <SectionHeading number="04" label="Contacto" title="Conversemos"/>
      <p className="mt-2 max-w-[54ch] text-base text-muted">Si tienes una oportunidad o un proyecto relacionado con ingeniería de software, sistemas distribuidos o DataOps, escríbeme.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <a className={primary} href={`mailto:${profile.email}`}>Escríbeme por correo <Icon name="mail" size="size-4"/></a>
        <a className={outline} href={profile.linkedin}><Icon name="linkedin" size="size-4"/> LinkedIn</a>
        <a className={outline} href={profile.github}><Icon name="github" size="size-4"/> GitHub</a>
        {cvReady && <a className={outline} href={profile.cv}><Icon name="file" size="size-4"/> CV en PDF</a>}
      </div>
    </div>
  </section>
}

function Detail({ project }: { project: Project }) {
  return <article className="mx-auto max-w-[1040px] py-8 sm:py-12">
    <a href="#proyectos" className={`${outline} mb-6`}><Icon name="back" size="size-4"/> Volver a proyectos</a>
    <p className="font-mono text-sm text-accent">{project.area} / {project.status}</p>
    <h1 id="project-title" tabIndex={-1} className="mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
    <p className="mt-3 text-lg text-muted">{project.problem}</p>
    <p className="mt-2 text-sm text-muted">{project.role} {project.date ? <time dateTime={project.date}>{new Intl.DateTimeFormat('es-PE', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(project.date))}</time> : 'Período por confirmar.'}</p>
    <div className="my-6 flex flex-wrap gap-2">{([[project.links.demo, 'Ver demo'], [project.links.repository, 'Repositorio'], [project.links.readme, 'README'], [project.links.ci, 'Ver CI']] as [string | undefined, string][]).filter(([href]) => href).map(([href, label], index) => <a key={label} href={href} className={index === 0 ? primary : outline}>{label} <Icon name="external" size="size-4"/></a>)}</div>
    <Diagram key={project.slug} project={project}/>
    <div className="mt-7 grid gap-4 sm:grid-cols-2">
      <DetailBlock title="Problema y solución"><p>{project.solution}</p></DetailBlock>
      <DetailBlock title="Decisiones de diseño"><p>{project.links.adrTitle}.</p><a className="inline-flex min-h-11 items-center gap-1 text-accent hover:underline" href={project.links.adr}>Leer el ADR <Icon name="external" size="size-4"/></a></DetailBlock>
      <DetailBlock title="Resultados y metodología" wide>
        <p className="font-mono text-2xl font-bold text-accent">{project.metric.value} {project.metric.unit}</p>
        <p>{project.metric.environment}</p><p>{project.metric.method}</p><p>{project.metric.results}</p>
        <a className="inline-flex min-h-11 items-center gap-1 text-accent hover:underline" href={project.links.benchmarks}>Ver benchmark en el README <Icon name="external" size="size-4"/></a>
      </DetailBlock>
      <DetailBlock title="Limitaciones y próximos pasos" wide><p>{project.limitations}</p><p><strong className="text-copy">Siguiente paso:</strong> {project.next}</p></DetailBlock>
      <DetailBlock title="Cómo ejecutarlo" wide><p>Requisitos: {project.requirements}</p><pre tabIndex={0} aria-label="Comandos de inicio" className="overflow-auto rounded-lg border border-line bg-base p-4 text-sm text-copy"><code>{project.setup}</code></pre></DetailBlock>
    </div>
  </article>
}

function DetailBlock({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  return <section className={`min-w-0 rounded-xl border border-line bg-surface p-5 ${wide ? 'sm:col-span-2' : ''}`}><h2 className="mb-2 text-lg font-semibold">{title}</h2><div className="space-y-2 text-base leading-relaxed text-muted">{children}</div></section>
}

const siteTitle = 'Junal Chowdhury Gomez — Portafolio'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [cvReady, setCvReady] = useState(false)
  const isProject = hash.startsWith('#proyecto/')
  const [, slug, subsection] = hash.split('/')
  const project = isProject ? publicProjects.find(item => slug === item.slug) : undefined

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetch(profile.cv, { method: 'HEAD', signal: controller.signal })
      .then(response => setCvReady(response.ok && /application\/pdf/i.test(response.headers.get('content-type') ?? '')))
      .catch(() => {})
    const shareImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
    if (shareImage) shareImage.content = new URL(shareImage.content, window.location.href).href
    return () => controller.abort()
  }, [])

  useEffect(() => {
    document.title = project ? `${project.title} — ${siteTitle}` : siteTitle
    if (isProject) {
      const architecture = project && subsection === 'arquitectura' ? document.getElementById('arquitectura') : null
      if (architecture) {
        architecture.scrollIntoView()
        architecture.focus({ preventScroll: true })
      } else {
        window.scrollTo(0, 0)
        document.getElementById('project-title')?.focus({ preventScroll: true })
      }
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash, isProject, project, subsection])

  return <>
    <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-accent focus:p-3 focus:text-base">Saltar al contenido</a>
    <header className="border-b border-line bg-base">
      <div className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 py-2`}>
        <a href="#inicio" className="inline-flex min-h-11 items-center gap-2.5 font-mono text-sm font-semibold" aria-label={`${profile.name}, inicio`}><span className="grid size-9 place-items-center rounded-lg border border-accent-line bg-accent-tint text-accent"><Icon name="code" size="size-[18px]"/></span> junal<span className="-ml-2.5 text-accent">.dev</span></a>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-x-4 sm:gap-x-7">
          {[['proyectos', 'Proyectos'], ['habilidades', 'Habilidades'], ['contacto', 'Contacto']].map(([id, label]) => <a key={id} href={`#${id}`} aria-current={hash === `#${id}` ? 'location' : undefined} className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-accent aria-[current=location]:text-accent">{label}</a>)}
        </nav>
        <a href={profile.github} aria-label="Perfil de GitHub" className="hidden size-11 place-items-center rounded-lg border border-line text-copy hover:text-accent md:grid"><Icon name="github" size="size-[18px]"/></a>
      </div>
    </header>
    <main id="contenido" tabIndex={-1} className={wrap}>
      {isProject ? project ? <Detail project={project}/> : <section className="py-14"><h1 id="project-title" tabIndex={-1} className="mb-5 text-3xl font-semibold">Proyecto no disponible</h1><a className={outline} href="#proyectos">Volver a proyectos</a></section> : <div id="inicio">
        <Hero cvReady={cvReady}/><Projects/><Skills/><Evidence/><Contact cvReady={cvReady}/>
      </div>}
    </main>
    <footer className="border-t border-line"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 py-3 text-sm text-muted`}><p>{profile.name} · Lima, Perú</p><a href="#inicio" className="inline-flex min-h-11 items-center hover:text-accent">Volver al inicio ↑</a></div></footer>
  </>
}