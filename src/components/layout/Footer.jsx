import { ArrowUp } from 'lucide-react'
import Container from '../ui/Container'
import Seal from '../ui/Seal'
import Flourish from '../ui/Flourish'
import { GitHubIcon, LinkedInIcon } from '../ui/Icons'
import { useSettings } from '../../context/SettingsContext'
import { SECTIONS } from '../../config/sections'
import { profile } from '../../config/profile'

export default function Footer() {
  const { t } = useSettings()
  return (
    <footer className="border-t border-borda bg-superficie">
      <Container className="py-14">
        <div className="flex flex-col items-center text-center">
          <Seal className="h-16 w-16" />
          <p className="mt-4 font-script text-3xl text-ouro-claro sm:text-4xl">{profile.fullName}</p>
          <Flourish className="mt-4" />

          <nav aria-label={t('a11y.footerNav')} className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="font-titulo text-xs font-semibold tracking-[0.14em] text-suave uppercase hover:text-ouro-claro">
                {t(`nav.${s.key}`)}
              </a>
            ))}
          </nav>

          <div className="mt-8 flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-borda text-tinta hover:border-ouro hover:text-ouro-claro">
              <GitHubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-borda text-tinta hover:border-ouro hover:text-ouro-claro">
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-borda pt-6 text-sm text-suave md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. {t('footer.rights')}
          </p>
          <p className="italic">{t('footer.line')}</p>
          <a href="#topo" className="inline-flex items-center gap-2 font-titulo text-xs font-semibold tracking-[0.14em] uppercase hover:text-ouro-claro">
            {t('a11y.backToTop')} <ArrowUp size={14} />
          </a>
        </div>
      </Container>
    </footer>
  )
}