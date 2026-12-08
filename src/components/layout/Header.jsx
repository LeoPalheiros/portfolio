import { useEffect, useState } from 'react'
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import Container from '../ui/Container'
import Seal from '../ui/Seal'
import { useSettings } from '../../context/SettingsContext'
import { useActiveSection } from '../../hooks/useActiveSection'
import { SECTIONS, SECTION_IDS } from '../../config/sections'
import { profile } from '../../config/profile'

export default function Header() {
  const { t, theme, lang, toggleTheme, toggleLang } = useSettings()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  // Esc fecha o menu do celular
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const iconButton =
    'grid h-11 w-11 place-items-center rounded-full border border-borda text-tinta transition-colors hover:border-ouro hover:text-ouro-claro'

  return (
    <header className="sticky top-0 z-50 border-b border-borda bg-fundo/85 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#topo" aria-label={t('a11y.home')} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Seal className="h-11 w-11" />
          <span className="hidden font-display text-lg font-bold tracking-wide whitespace-nowrap text-tinta sm:block xl:hidden 2xl:block">
            {profile.name}
          </span>
        </a>

        <nav aria-label={t('a11y.mainNav')} className="hidden items-center gap-7 xl:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              className={`group flex items-baseline gap-2 font-titulo text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors hover:text-ouro-claro ${
                active === s.id ? 'text-ouro-claro' : 'text-suave'
              }`}
            >
              <span className="text-[11px] text-ouro">{s.numeral}</span>
              {t(`nav.${s.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.cv[lang]}
            download={profile.cvFileName}
            className="mr-1 hidden items-center gap-2 rounded-sm border border-ouro px-4 py-2 font-titulo text-xs font-semibold tracking-[0.12em] text-ouro-claro uppercase transition-colors hover:bg-ouro/15 xl:inline-flex"
          >
            <FileDown size={16} />
            {t('nav.cv')}
          </a>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t('a11y.langSwitch')}
            className="flex h-11 items-center rounded-full border border-borda px-3 font-titulo text-xs font-bold tracking-widest transition-colors hover:border-ouro"
          >
            <span className={lang === 'pt' ? 'text-ouro-claro' : 'text-suave'}>PT</span>
            <span className="mx-1.5 text-borda">/</span>
            <span className={lang === 'en' ? 'text-ouro-claro' : 'text-suave'}>EN</span>
          </button>

          <button type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t('a11y.toLight') : t('a11y.toDark')} className={iconButton}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`${iconButton} xl:hidden`}
            aria-label={open ? t('a11y.menuClose') : t('a11y.menuOpen')}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {open && (
        <nav aria-label={t('a11y.mobileNav')} className="border-t border-borda bg-fundo xl:hidden">
          <Container className="flex flex-col py-3">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-borda/60 py-3.5 font-display text-2xl text-tinta hover:text-ouro-claro"
              >
                <span className="w-8 text-base text-ouro">{s.numeral}</span>
                {t(`nav.${s.key}`)}
              </a>
            ))}
            <a
              href={profile.cv[lang]}
              download={profile.cvFileName}
              onClick={() => setOpen(false)}
              className="mt-4 mb-2 inline-flex items-center justify-center gap-2 rounded-sm border border-ouro py-3 font-titulo text-sm font-semibold tracking-[0.12em] text-ouro-claro uppercase"
            >
              <FileDown size={18} />
              {t('hero.ctaCv')}
            </a>
          </Container>
        </nav>
      )}
    </header>
  )
}