import { useEffect, useRef } from 'react'
import { useSettings } from '../../context/SettingsContext'

// Luz de tocha que segue o cursor. Só no tema escuro, com mouse e sem "reduzir movimento".
export default function TorchGlow() {
  const ref = useRef(null)
  const { theme } = useSettings()

  useEffect(() => {
    if (theme !== 'dark') return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const el = ref.current
    let frame = 0
    let x = 0
    let y = 0

    const onMove = (event) => {
      x = event.clientX
      y = event.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
        el.style.opacity = '1'
      })
    }
    const onLeave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [theme])

  if (theme !== 'dark') return null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgb(255 176 80 / 0.11), transparent 65%)',
        mixBlendMode: 'screen',
      }}
    />
  )
}
