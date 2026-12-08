import { useEffect, useState } from 'react'

// Quanto (0 a 1) de um elemento já passou da linha de leitura. Usado na linha do tempo.
export function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let frame = 0

    const calculate = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const readingLine = window.innerHeight * 0.6
      setProgress(Math.min(1, Math.max(0, (readingLine - rect.top) / rect.height)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(calculate)
    }

    calculate()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref])

  return progress
}
