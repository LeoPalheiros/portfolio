import { useEffect, useRef, useState } from 'react'
import { Check, Copy, FileDown, Mail } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { GitHubIcon, LinkedInIcon } from '../ui/Icons'
import { useSettings } from '../../context/SettingsContext'
import { profile } from '../../config/profile'

const field =
  'w-full rounded-sm border border-borda bg-fundo px-4 py-3 text-tinta placeholder:text-suave/60 focus:border-ouro aria-[invalid=true]:border-sangue'

export default function Contact() {
  const { t, lang } = useSettings()
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('freelance')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      /* alguns navegadores bloqueiam: o e-mail continua visível na tela */
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2200)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    if (name.trim().length < 2) found.name = t('contact.form.errName')
    if (message.trim().length < 10) found.message = t('contact.form.errMessage')
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`contato-${first}`)?.focus()
      return
    }

    const f = (key) => t(`contact.form.${key}`)
    const subjectLine = `${t(`contact.form.subjects.${subject}`)} | ${name.trim()}`
    const body = `${f('mailGreeting')}\n\n${message.trim()}\n\n${f('mailFrom')}\n${name.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="scroll-mt-20 border-t border-borda bg-superficie py-24 md:py-32">
      <Container>
        <SectionHeading numeral="VI" kicker={t('contact.kicker')} title={t('contact.title')} id="titulo-contato">
          {t('contact.lead')}
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <form onSubmit={handleSubmit} noValidate className="moldura space-y-5 p-6 sm:p-9">
              <div>
                <label htmlFor="contato-name" className="mb-1.5 block font-titulo text-xs font-semibold tracking-[0.16em] text-ouro uppercase">
                  {t('contact.form.name')}
                </label>
                <input
                  id="contato-name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setErrors((p) => ({ ...p, name: undefined }))
                  }}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'erro-name' : undefined}
                  className={field}
                />
                {errors.name && (
                  <p id="erro-name" className="mt-1.5 text-base text-sangue">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contato-subject" className="mb-1.5 block font-titulo text-xs font-semibold tracking-[0.16em] text-ouro uppercase">
                  {t('contact.form.subject')}
                </label>
                <select id="contato-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={field}>
                  {['freelance', 'job', 'other'].map((s) => (
                    <option key={s} value={s}>
                      {t(`contact.form.subjects.${s}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contato-message" className="mb-1.5 block font-titulo text-xs font-semibold tracking-[0.16em] text-ouro uppercase">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="contato-message"
                  rows={5}
                  maxLength={1200}
                  placeholder={t('contact.form.messagePlaceholder')}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    setErrors((p) => ({ ...p, message: undefined }))
                  }}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'erro-message' : undefined}
                  className={`${field} resize-none`}
                />
                {errors.message && (
                  <p id="erro-message" className="mt-1.5 text-base text-sangue">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit">
                  <Mail size={16} /> {t('contact.form.send')}
                </Button>
                <p className="max-w-xs text-sm text-suave italic">{t('contact.form.note')}</p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="font-display text-2xl text-ouro-claro">{t('contact.channels')}</h3>

            <div className="mt-6 flex flex-wrap items-center gap-3 border border-borda bg-painel p-4">
              <div className="flex min-w-0 basis-full items-center gap-3 sm:basis-0 sm:flex-1">
                <Mail size={20} className="flex-none text-ouro" />
                <a href={`mailto:${profile.email}`} className="min-w-0 text-lg [overflow-wrap:anywhere] text-tinta hover:text-ouro-claro">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-sm border border-borda px-3 py-2 font-titulo text-xs font-semibold tracking-[0.1em] text-suave uppercase transition-colors hover:border-ouro hover:text-ouro-claro"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span aria-live="polite">{copied ? t('contact.copied') : t('contact.copy')}</span>
              </button>
            </div>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-borda bg-painel p-4 transition-colors hover:border-ouro"
                >
                  <LinkedInIcon className="h-6 w-6 text-ouro" />
                  <span className="text-lg">LinkedIn</span>
                  <span className="ml-auto text-sm text-suave">leonardo-palheiros</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 border border-borda bg-painel p-4 transition-colors hover:border-ouro"
                >
                  <GitHubIcon className="h-6 w-6 text-ouro" />
                  <span className="text-lg">GitHub</span>
                  <span className="ml-auto text-sm text-suave">LeoPalheiros</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.cv[lang]}
                  download={profile.cvFileName}
                  className="flex items-center gap-4 border border-ouro bg-ouro/10 p-4 transition-colors hover:bg-ouro/20"
                >
                  <FileDown size={24} className="text-ouro-claro" />
                  <span className="text-lg text-ouro-claro">{t('contact.cv')}</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
