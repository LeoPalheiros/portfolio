import { useInView } from '../../hooks/useInView'

// Faz o conteúdo surgir suavemente ao entrar na tela.
export default function Reveal({ delay = 0, className = '', children }) {
  const [ref, inView] = useInView({ threshold: 0.12 })
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}
