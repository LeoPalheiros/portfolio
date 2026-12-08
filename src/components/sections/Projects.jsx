import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Code, ExternalLink, X } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Seal from '../ui/Seal'
import SectionHeading from '../ui/SectionHeading'
import { useSettings } from '../../context/SettingsContext'
import { projects } from '../../data/projects'

// Captura de tela do projeto, com plano B (selo) se o arquivo ainda não existir.
function Shot({ project, alt, className = '' }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`relative overflow-hidden bg-superficie ${className}`}>
      {ok ? (
        <img
          src={project.image}
          alt={alt}
          loading="lazy"
          onError={() => setOk(false)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_40%,#3a2810,#120e09)]">
          <Seal className="h-16 w-16 opacity-80" />
        </div>
      )}
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const { t, tx, lang } = useSettings()
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!project && dialog.open) dialog.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="titulo-dialogo"
      className="m-auto max-h-[92vh] w-[min(94vw,60rem)] overflow-y-auto border border-ouro bg-painel p-0 text-tinta backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label={t('projects.close')}
            className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-ouro bg-fundo/80 text-ouro-claro hover:bg-ouro hover:text-sobre-ouro"
          >
            <X size={20} />
          </button>

          <Shot project={project} alt={`${t('projects.preview')}: ${tx(project.name)}`} className="aspect-16/9 max-h-[38vh] w-full border-b border-borda" />

          <div className="p-6 sm:p-10">
            <p className="font-titulo text-xs font-semibold tracking-[0.18em] text-ouro uppercase">
              {t(`projects.kinds.${project.kind}`)} · {project.year}
            </p>
            <h3 id="titulo-dialogo" className="mt-3 font-display text-3xl text-ouro-claro sm:text-4xl">
              {tx(project.name)}
            </h3>
            <p className="mt-2 font-script text-3xl text-suave">{tx(project.tagline)}</p>
            <p className="mt-6 max-w-3xl text-xl text-tinta/90">{tx(project.description)}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-titulo text-xs font-semibold tracking-[0.18em] text-ouro uppercase">{t('projects.highlights')}</h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights[lang].map((h) => (
                    <li key={h} className="flex gap-3 text-lg text-tinta/90">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rotate-45 bg-ouro" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-titulo text-xs font-semibold tracking-[0.18em] text-ouro uppercase">{t('projects.stack')}</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="rounded-full border border-borda px-3.5 py-1 text-base text-suave">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={project.url} external>
                {t('projects.visit')} <ExternalLink size={16} />
              </Button>
              {project.repo && (
                <Button variant="outline" href={project.repo} external>
                  <Code size={16} /> {t('projects.code')}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default function Projects() {
  const { t, tx } = useSettings()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)

  const visible = projects.filter((p) => filter === 'all' || p.kind === filter)

  return (
    <section id="cronicas" aria-labelledby="titulo-cronicas" className="scroll-mt-20 border-y border-borda bg-superficie py-24 md:py-32">
      <Container>
        <SectionHeading numeral="IV" kicker={t('projects.kicker')} title={t('projects.title')} id="titulo-cronicas">
          {t('projects.intro')}
        </SectionHeading>

        <div role="group" aria-label={t('projects.title')} className="mb-10 flex flex-wrap gap-2">
          {['all', 'own', 'training'].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-sm border px-5 py-2.5 font-titulo text-sm font-semibold tracking-[0.1em] uppercase transition-colors ${
                filter === f ? 'border-ouro bg-ouro text-sobre-ouro' : 'border-borda text-suave hover:border-ouro hover:text-ouro-claro'
              }`}
            >
              {t(`projects.filters.${f}`)}
            </button>
          ))}
        </div>

        <ul className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <article className="moldura group flex h-full flex-col">
                  <button type="button" onClick={() => setOpen(p)} aria-label={`${t('projects.open')}: ${tx(p.name)}`} className="block overflow-hidden text-left">
                    <Shot project={p} alt="" className="aspect-16/10 w-full border-b border-borda transition-transform duration-700 group-hover:scale-[1.03]" />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-titulo text-xs font-semibold tracking-[0.18em] text-ouro uppercase">
                      {t(`projects.kinds.${p.kind}`)} · {p.year}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-ouro-claro">{tx(p.name)}</h3>
                    <p className="mt-2 text-lg text-suave">{tx(p.tagline)}</p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {p.stack.slice(0, 4).map((s) => (
                        <li key={s} className="rounded-full border border-borda px-3 py-0.5 text-sm text-suave">
                          {s}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <button
                        type="button"
                        onClick={() => setOpen(p)}
                        className="inline-flex items-center gap-2 font-titulo text-xs font-semibold tracking-[0.14em] text-ouro-claro uppercase hover:underline"
                      >
                        <BookOpen size={16} /> {t('projects.open')}
                      </button>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t('projects.visit')}: ${tx(p.name)}`}
                        className="grid h-10 w-10 place-items-center rounded-full border border-borda text-tinta transition-colors hover:border-ouro hover:text-ouro-claro"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
