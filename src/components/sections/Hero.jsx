import { useState } from 'react'
import { ArrowRight, FileDown } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Embers from '../effects/Embers'
import { useSettings } from '../../context/SettingsContext'
import { profile } from '../../config/profile'

export default function Hero() {
  const { t, theme, lang } = useSettings()
  const [imageOk, setImageOk] = useState(true)

  return (
    <section id="topo" className="relative isolate overflow-hidden border-b border-borda">
      {/* Fundo: pintura (hero.jpg) com plano B em degradê caso a imagem não exista */}
      <div className="absolute inset-0 -z-40 bg-[radial-gradient(ellipse_at_75%_35%,#5a3a14_0%,#1c130a_45%,#0a0806_100%)]" />
      {imageOk && (
        <img
          src="/images/hero.jpg"
          alt=""
          fetchPriority="high"
          onError={() => setImageOk(false)}
          className="anim-zoom absolute inset-0 -z-30 h-full w-full object-cover object-[70%_center]"
        />
      )}
      <div className="absolute inset-0 -z-20 bg-fundo/60 md:bg-transparent md:bg-linear-to-r md:from-fundo md:via-fundo/80 md:to-fundo/5" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-40 bg-linear-to-t from-fundo to-transparent" />
      <Embers active={theme === 'dark'} className="-z-10" />

      <Container className="flex min-h-[calc(100svh-4.5rem)] items-center pt-20 pb-20 md:pt-24 md:pb-36">
        <div className="max-w-3xl">
          <p className="anim-subir font-script text-4xl text-ouro-claro md:text-5xl">{t('hero.greeting')}</p>

          <h1 className="anim-subir mt-3 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.5rem]" style={{ animationDelay: '120ms' }}>
            <span className="texto-ouro block">Leonardo</span>
            <span className="texto-ouro block">Palheiros</span>
          </h1>

          <p className="anim-subir mt-6 font-titulo text-sm font-semibold tracking-[0.2em] text-ouro-claro uppercase sm:text-lg sm:tracking-[0.28em]" style={{ animationDelay: '240ms' }}>
            {t('hero.role')}
          </p>

          <p className="anim-subir mt-5 max-w-xl text-xl text-tinta/90 md:text-2xl" style={{ animationDelay: '340ms' }}>
            {t('hero.tagline')}
          </p>

          <p className="anim-subir mt-7 inline-flex items-center gap-3 rounded-full border border-borda bg-fundo/60 px-4 py-2 text-base text-suave backdrop-blur-sm" style={{ animationDelay: '440ms' }}>
            <span className="anim-chama h-2.5 w-2.5 rounded-full bg-brasa shadow-[0_0_12px_var(--brasa)]" />
            {t('hero.status')}
          </p>

          <div className="anim-subir mt-9 flex flex-wrap gap-3" style={{ animationDelay: '540ms' }}>
            <Button href="#cronicas" className="w-full sm:w-auto">
              {t('hero.ctaProjects')} <ArrowRight size={16} />
            </Button>
            <Button variant="outline" href={profile.cv[lang]} download={profile.cvFileName} className="w-full sm:w-auto">
              <FileDown size={16} /> {t('hero.ctaCv')}
            </Button>
            <Button variant="ghost" href="#contato" className="w-full sm:w-auto">
              {t('hero.ctaTalk')}
            </Button>
          </div>
        </div>
      </Container>

      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-suave hover:text-ouro-claro md:flex"
      >
        <span className="font-titulo text-[11px] font-semibold tracking-[0.25em] uppercase">{t('hero.scroll')}</span>
        <span className="relative h-10 w-px overflow-hidden bg-borda">
          <span className="anim-descer absolute inset-0 bg-ouro" />
        </span>
      </a>
    </section>
  )
}
