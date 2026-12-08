import { useEffect, useRef } from 'react'

// Brasas subindo, desenhadas em canvas. Pausa fora da tela e some com "reduzir movimento".
export default function Embers({ active = true, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!active) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const count = window.innerWidth < 768 ? 26 : 56
    const particles = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const spawn = (initial) => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 10,
      r: Math.random() * 1.7 + 0.6,
      speed: Math.random() * 0.45 + 0.15,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.005,
      life: Math.random() * 0.6 + 0.4,
      flicker: Math.random() * Math.PI * 2,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const tick = () => {
      if (!visible) {
        frame = 0
        return
      }
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.y -= p.speed
        p.sway += p.swaySpeed
        p.x += Math.sin(p.sway) * 0.35
        p.flicker += 0.08
        if (p.y < -10) Object.assign(p, spawn(false))
        const fade = Math.min(1, p.y / (height * 0.9))
        const alpha = Math.max(0, p.life * fade * (0.6 + 0.4 * Math.sin(p.flicker)))
        ctx.beginPath()
        ctx.fillStyle = `rgba(255, ${150 + Math.floor(60 * p.life)}, 60, ${alpha})`
        ctx.shadowColor = 'rgba(255, 140, 40, 0.9)'
        ctx.shadowBlur = 8
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(tick)
    }

    resize()
    for (let i = 0; i < count; i += 1) particles.push(spawn(true))

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(tick)
    })
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [active])

  if (!active) return null
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
