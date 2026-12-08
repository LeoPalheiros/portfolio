import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Journey from './components/sections/Journey'
import Arsenal from './components/sections/Arsenal'
import Projects from './components/sections/Projects'
import Craft from './components/sections/Craft'
import Contact from './components/sections/Contact'
import ScrollProgress from './components/effects/ScrollProgress'
import TorchGlow from './components/effects/TorchGlow'
import { useSettings } from './context/SettingsContext'

export default function App() {
  const { t } = useSettings()
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-sm focus:bg-ouro focus:px-5 focus:py-3 focus:text-sobre-ouro"
      >
        {t('a11y.skip')}
      </a>
      <ScrollProgress />
      <TorchGlow />
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Journey />
        <Arsenal />
        <Projects />
        <Craft />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
