import { useState } from 'react'
import { GraduationCap, Languages, MapPin, Compass } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Seal from '../ui/Seal'
import SectionHeading from '../ui/SectionHeading'
import { useSettings } from '../../context/SettingsContext'

export default function About() {
  const { t } = useSettings()
  const [photoOk, setPhotoOk] = useState(true)

  const facts = [
    { icon: MapPin, label: t('about.facts.location'), value: t('about.facts.locationValue') },
    { icon: Languages, label: t('about.facts.languages'), value: t('about.facts.languagesValue') },
    { icon: GraduationCap, label: t('about.facts.education'), value: t('about.facts.educationValue') },
    { icon: Compass, label: t('about.facts.focus'), value: t('about.facts.focusValue') },
  ]

  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading numeral="I" kicker={t('about.kicker')} title={t('about.title')} id="titulo-sobre" />

        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <Reveal>
            {/* Retrato em arco: use public/images/perfil.jpg (foto sua, proporção 4:5) */}
            <div className="relative mx-auto max-w-sm">
              <div className="rounded-t-full border border-ouro p-2">
                <div className="relative aspect-4/5 overflow-hidden rounded-t-full bg-painel">
                  {photoOk ? (
                    <img
                      src="/images/perfil.jpg"
                      alt={t('a11y.portrait')}
                      loading="lazy"
                      onError={() => setPhotoOk(false)}
                      className="h-full w-full object-cover sepia-[.35] transition-[filter] duration-700 hover:sepia-0"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_30%,#4a3010,#14100a)]">
                      <Seal className="h-40 w-40" />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-fundo/50 via-transparent to-transparent" />
                </div>
              </div>
              <p className="mt-5 text-center font-script text-4xl text-ouro-claro">Leonardo Palheiros</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-6 text-xl text-tinta/90">
              <p className="capitular">{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <dl className="mt-10 grid gap-px overflow-hidden border border-borda bg-borda sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-painel p-5">
                  <dt className="flex items-center gap-2 font-titulo text-xs font-semibold tracking-[0.16em] text-ouro uppercase">
                    <Icon size={15} />
                    {label}
                  </dt>
                  <dd className="mt-2 text-lg leading-snug text-tinta">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
