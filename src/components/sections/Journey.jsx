import { useRef } from 'react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { useSettings } from '../../context/SettingsContext'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { journey } from '../../data/journey'

export default function Journey() {
  const { t, tx } = useSettings()
  const listRef = useRef(null)
  const progress = useScrollProgress(listRef)

  return (
    <section id="jornada" aria-labelledby="titulo-jornada" className="scroll-mt-20 border-y border-borda bg-superficie py-24 md:py-32">
      <Container>
        <SectionHeading numeral="II" kicker={t('journey.kicker')} title={t('journey.title')} id="titulo-jornada">
          {t('journey.intro')}
        </SectionHeading>

        <ol ref={listRef} className="relative ml-3 max-w-5xl md:ml-6">
          {/* Linha da jornada: o trecho dourado cresce conforme a leitura */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-px bg-borda" />
          <span aria-hidden="true" className="absolute top-2 left-0 w-px bg-ouro shadow-[0_0_10px_var(--ouro)]" style={{ height: `calc(${progress * 100}% - 0.5rem)` }} />

          {journey.map((item, i) => {
            const lit = progress >= (i + 0.35) / journey.length
            return (
              <li key={item.id} className="relative pb-14 pl-10 last:pb-0 md:pl-14">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 left-0 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border transition-all duration-500 ${
                    lit ? 'border-ouro-claro bg-ouro shadow-[0_0_14px_var(--ouro)]' : 'border-borda bg-fundo'
                  }`}
                />
                <Reveal>
                  <div className="lg:grid lg:grid-cols-[17rem_1fr] lg:gap-10">
                    <div>
                      <p className="font-display text-3xl text-ouro-claro">{item.year}</p>
                      <p className="mt-1 font-titulo text-xs font-semibold tracking-[0.16em] text-ouro uppercase">{tx(item.place)}</p>
                    </div>
                    <div className="mt-3 lg:mt-0">
                      <h3 className="text-2xl text-tinta md:text-3xl">{tx(item.title)}</h3>
                      <p className="mt-3 max-w-2xl text-xl text-tinta/85">{tx(item.text)}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
