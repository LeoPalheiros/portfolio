import { useState } from 'react'
import { Hammer, Shield, Sparkles, Swords } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { useSettings } from '../../context/SettingsContext'
import { skillCategories } from '../../data/skills'

const icons = { Swords, Hammer, Sparkles, Shield }

export default function Arsenal() {
  const { t, tx } = useSettings()
  const [categoryId, setCategoryId] = useState(skillCategories[0].id)
  const [selected, setSelected] = useState(0)

  const category = skillCategories.find((c) => c.id === categoryId)
  const skill = category.skills[selected] ?? category.skills[0]
  const note = skill.note ? tx(skill.note) : t('arsenal.noNote')

  const chooseCategory = (id) => {
    setCategoryId(id)
    setSelected(0)
  }

  return (
    <section id="arsenal" aria-labelledby="titulo-arsenal" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading numeral="III" kicker={t('arsenal.kicker')} title={t('arsenal.title')} id="titulo-arsenal">
          {t('arsenal.intro')}
        </SectionHeading>

        <Reveal>
          {/* Categorias */}
          <div role="group" aria-label={t('arsenal.title')} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {skillCategories.map((c) => {
              const Icon = icons[c.icon]
              const on = c.id === categoryId
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => chooseCategory(c.id)}
                  className={`inline-flex flex-none items-center gap-2.5 rounded-sm border px-5 py-3 font-titulo text-sm font-semibold tracking-[0.1em] uppercase transition-colors ${
                    on ? 'border-ouro bg-ouro text-sobre-ouro' : 'border-borda text-suave hover:border-ouro hover:text-ouro-claro'
                  }`}
                >
                  <Icon size={17} />
                  {t(`arsenal.categories.${c.id}`)}
                </button>
              )
            })}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_minmax(0,24rem)]">
            {/* Runas */}
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {category.skills.map((s, i) => {
                const on = i === selected
                return (
                  <li key={categoryId + i}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelected(i)}
                      className={`flex min-h-24 w-full flex-col items-center justify-center gap-3 border px-3 py-4 text-center transition-all duration-300 ${
                        on
                          ? 'border-ouro bg-ouro/12 shadow-[0_0_22px_-6px_var(--ouro)]'
                          : 'border-borda bg-painel hover:-translate-y-0.5 hover:border-ouro/70'
                      }`}
                    >
                      <span aria-hidden="true" className={`h-2 w-2 rotate-45 transition-colors ${on ? 'bg-ouro-claro' : 'bg-borda'}`} />
                      <span className={`font-titulo text-base leading-tight font-semibold ${on ? 'text-ouro-claro' : 'text-tinta'}`}>
                        {tx(s.name)}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* Pergaminho com o detalhe da runa */}
            <div className="moldura p-7" aria-live="polite">
              <p className="font-titulo text-xs font-semibold tracking-[0.18em] text-ouro uppercase">{t(`arsenal.categories.${categoryId}`)}</p>
              <h3 className="mt-3 font-display text-2xl text-ouro-claro">{tx(skill.name)}</h3>
              <p className="mt-4 text-xl text-tinta/90">{note}</p>
              <p className="mt-6 border-t border-borda pt-4 text-sm text-suave italic">{t('arsenal.hint')}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
