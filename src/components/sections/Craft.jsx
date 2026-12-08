import { useState } from 'react'
import { Globe, LayoutDashboard, Plug, Rocket, ShoppingBag, Wrench } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { useSettings } from '../../context/SettingsContext'
import { services, processSteps } from '../../data/services'

const icons = { Globe, Rocket, ShoppingBag, LayoutDashboard, Wrench, Plug }

export default function Craft() {
  const { t, tx } = useSettings()
  const [imageOk, setImageOk] = useState(true)

  return (
    <section id="oficio" aria-labelledby="titulo-oficio" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading numeral="V" kicker={t('craft.kicker')} title={t('craft.title')} id="titulo-oficio" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-2xl leading-snug text-tinta">{t('craft.lead')}</p>
            <p className="mt-6 text-xl text-suave">{t('craft.body')}</p>
            <Button href="#contato" className="mt-8">
              {t('craft.cta')}
            </Button>
          </Reveal>

          <Reveal delay={120}>
            <div className="moldura p-2">
              <div className="aspect-4/3 overflow-hidden bg-superficie">
                {imageOk ? (
                  <img
                    src="/images/oficio.jpg"
                    alt={t('craft.imageAlt')}
                    loading="lazy"
                    onError={() => setImageOk(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-[radial-gradient(circle_at_40%_60%,#7a3a10,#1a0f08_65%)]" />
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <h3 className="mt-20 font-display text-2xl text-ouro-claro md:text-3xl">{t('craft.servicesTitle')}</h3>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.id}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="moldura h-full p-7">
                    <Icon size={28} strokeWidth={1.4} className="text-ouro" />
                    <h4 className="mt-5 text-xl text-tinta">{tx(s.title)}</h4>
                    <p className="mt-2 text-lg text-suave">{tx(s.text)}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <h3 className="mt-20 font-display text-2xl text-ouro-claro md:text-3xl">{t('craft.processTitle')}</h3>
        <ol className="mt-8 grid gap-8 md:grid-cols-4">
          {processSteps.map((p, i) => (
            <li key={p.id} className="border-t border-ouro pt-5">
              <Reveal delay={i * 90}>
                <span className="font-display text-4xl text-ouro-claro">{i + 1}</span>
                <h4 className="mt-2 text-xl text-tinta">{tx(p.title)}</h4>
                <p className="mt-2 text-lg text-suave">{tx(p.text)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
