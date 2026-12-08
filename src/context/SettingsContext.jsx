import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from '../i18n/ui'

const SettingsContext = createContext(null)

const THEME_KEY = 'lp:theme'
const LANG_KEY = 'lp:lang'

function readSaved(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* sem armazenamento: a preferência vale só nesta visita */
  }
}

export function SettingsProvider({ children }) {
  // Padrão: tema escuro e português
  const [theme, setTheme] = useState(() => readSaved(THEME_KEY, ['dark', 'light'], 'dark'))
  const [lang, setLang] = useState(() => readSaved(LANG_KEY, ['pt', 'en'], 'pt'))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0a0806' : '#e8dbbd')
    save(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = ui[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].meta.description)
    save(LANG_KEY, lang)
  }, [lang])

  const value = useMemo(
    () => ({
      theme,
      lang,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      toggleLang: () => setLang((l) => (l === 'pt' ? 'en' : 'pt')),
      // t('hero.role') busca um texto da interface no idioma atual
      t: (path) => path.split('.').reduce((obj, key) => obj?.[key], ui[lang]) ?? path,
      // tx({ pt, en }) escolhe o texto do idioma atual (aceita também texto simples)
      tx: (value) => (typeof value === 'string' ? value : (value?.[lang] ?? value?.pt ?? '')),
    }),
    [theme, lang],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings precisa estar dentro de <SettingsProvider>')
  return context
}
