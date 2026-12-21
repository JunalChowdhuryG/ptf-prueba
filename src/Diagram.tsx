import { useEffect, useState } from 'react'
import type { Project } from './projects'

type DiagramImage = { url: string; width: number; height: number }
const sizes = [['Ajustar', 0], ['100 %', 1], ['150 %', 1.5]] as const
let renderer: Promise<typeof import('mermaid')['default']> | undefined
let sequence = 0

function loadRenderer() {
  return renderer ??= import('mermaid').then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      htmlLabels: false,
      theme: 'base',
      fontFamily: 'system-ui, sans-serif',
      themeCSS: '.edgeLabel rect { opacity: 1 !important; }',
      themeVariables: {
        darkMode: true,
        background: '#0d1117',
        primaryColor: '#161b22',
        primaryTextColor: '#e6edf3',
        primaryBorderColor: '#538ac0',
        secondaryColor: '#12253b',
        tertiaryColor: '#11251b',
        lineColor: '#a6b0bd',
        edgeLabelBackground: '#161b22',
        fontSize: '16px',
      },
      flowchart: { useMaxWidth: false, curve: 'basis' },
    })
    return mermaid
  })
}

export default function Diagram({ project }: { project: Project }) {
  const [image, setImage] = useState<DiagramImage | null>(null)
  const [failed, setFailed] = useState(false)
  const [scale, setScale] = useState(0)
  const { source, summary } = project.diagram

  useEffect(() => {
    let disposed = false
    let objectUrl: string | undefined
    loadRenderer().then(async mermaid => {
      if (disposed) return
      const { svg } = await mermaid.render(`architecture-${++sequence}`, source)
      if (disposed) return
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
      const root = doc.documentElement
      const [x, y, width, height] = (root.getAttribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number)
      if (![x, y, width, height].every(Number.isFinite) || !(width > 0 && height > 0)) throw new Error('SVG without valid bounds')
      root.removeAttribute('style')
      root.setAttribute('width', String(width))
      root.setAttribute('height', String(height))
      const background = doc.createElementNS('http://www.w3.org/2000/svg', 'rect')
      for (const [attribute, value] of Object.entries({ x, y, width, height, fill: '#0d1117' })) background.setAttribute(attribute, String(value))
      root.prepend(background)
      objectUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml;charset=utf-8' }))
      setImage({ url: objectUrl, width, height })
    }).catch(() => { if (!disposed) setFailed(true) })
    return () => {
      disposed = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [source])

  return <section id="arquitectura" tabIndex={-1} aria-labelledby="architecture-title" className="scroll-mt-5 overflow-hidden rounded-xl border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
      <div><p className="font-mono text-xs tracking-widest text-accent uppercase">Mermaid / Flujo</p><h2 id="architecture-title" className="text-xl font-semibold">Arquitectura</h2></div>
      {image && !failed && <div role="group" aria-label="Tamaño del diagrama" className="flex flex-wrap gap-1">
        {sizes.map(([label, value]) => <button type="button" key={label} onClick={() => setScale(value)} aria-pressed={scale === value} className="min-h-11 min-w-11 rounded-md border border-line px-3 text-sm font-semibold whitespace-nowrap text-copy hover:text-accent aria-pressed:border-accent-line aria-pressed:bg-accent-tint aria-pressed:text-accent">{label}</button>)}
      </div>}
    </div>
    <figure>
      {image && !failed ? <div role="region" aria-label={`Área desplazable del diagrama de ${project.title}`} tabIndex={0} className="max-h-[min(65vh,620px)] overflow-auto bg-canvas p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-5">
        <div className="grid min-w-full justify-items-center" style={scale ? { width: image.width * scale } : undefined}>
          <img src={image.url} width={Math.ceil(image.width * (scale || 1))} height={Math.ceil(image.height * (scale || 1))} style={scale ? undefined : { width: `min(100%, ${image.width}px, calc((min(65vh, 620px) - 40px) * ${image.width / image.height}))` }} className={`block h-auto ${scale ? 'max-w-none' : 'max-w-full'}`} alt={`Diagrama de arquitectura de ${project.title}`} onError={() => setFailed(true)}/>
        </div>
      </div> : <p role="status" className="grid min-h-32 place-items-center bg-canvas p-5 text-center text-sm text-muted">{failed ? 'No se pudo mostrar el diagrama. Puedes consultar la descripción y el código Mermaid debajo.' : 'Cargando diagrama…'}</p>}
      <figcaption className="border-t border-line px-4 py-4 text-sm leading-relaxed text-muted sm:px-5">{summary}</figcaption>
    </figure>
    <details className="border-t border-line">
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-4 text-sm font-semibold text-accent before:content-['›'] open:before:rotate-90 focus-visible:-outline-offset-2 sm:px-5">Ver código Mermaid</summary>
      <pre tabIndex={0} aria-label="Código Mermaid" className="mx-4 mb-4 overflow-auto rounded-lg border border-line bg-canvas p-4 text-sm text-copy sm:mx-5"><code>{source}</code></pre>
    </details>
  </section>
}
