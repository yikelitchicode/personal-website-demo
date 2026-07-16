import { useEffect, useRef } from 'react'
import styles from './ParticleCanvas.module.css'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let particles = []
    const pointer = { x: -1000, y: -1000 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(22, Math.floor(rect.width / 25))
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - .5) * .32,
        vy: (Math.random() - .5) * .32,
        radius: 2 + Math.random() * 6,
        color: i % 3 === 0 ? '#fb923c' : '#f43f5e',
      }))
    }
    const move = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }
    const draw = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p, i) => {
        const dx = pointer.x - p.x
        const dy = pointer.y - p.y
        const distance = Math.hypot(dx, dy)
        if (distance < 130) {
          p.vx -= dx * .00005
          p.vy -= dy * .00005
        }
        p.x += p.vx; p.y += p.vy
        if (p.x < -10 || p.x > width + 10) p.vx *= -1
        if (p.y < -10 || p.y > height + 10) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color; ctx.globalAlpha = .45; ctx.fill()
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j]
          const d = Math.hypot(q.x - p.x, q.y - p.y)
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = '#7a4650'; ctx.globalAlpha = (1 - d / 110) * .16; ctx.stroke()
          }
        }
      })
      ctx.globalAlpha = 1
      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }
    resize(); draw()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', () => { pointer.x = -1000 })
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}
