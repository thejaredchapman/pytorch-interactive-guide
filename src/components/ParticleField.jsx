import { useRef, useEffect, useCallback } from 'react'

export default function ParticleField({ activeColor = '#FF6B6B', theme = 'dark' }) {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const mouse = useRef({ x: -1000, y: -1000 })
  const animRef = useRef(null)
  const colorRef = useRef(activeColor)
  const themeRef = useRef(theme)

  colorRef.current = activeColor
  themeRef.current = theme

  const initParticles = useCallback((width, height) => {
    const count = Math.min(Math.floor((width * height) / 8000), 120)
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      pulseSpeed: Math.random() * 0.02 + 0.005,
      pulsePhase: Math.random() * Math.PI * 2,
    }))
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      if (particles.current.length === 0) initParticles(w, h)
    }

    const handleMouse = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const hexToRgb = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return { r, g, b }
    }

    const animate = (time) => {
      ctx.clearRect(0, 0, w, h)

      const color = hexToRgb(colorRef.current)
      const isLight = themeRef.current === 'light'
      const opacityMul = isLight ? 0.5 : 1
      const pts = particles.current

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]

        // Gentle drift
        p.x += p.vx
        p.y += p.vy

        // Mouse repulsion
        const dx = p.x - mouse.current.x
        const dy = p.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          const force = (150 - dist) / 150
          p.vx += (dx / dist) * force * 0.15
          p.vy += (dy / dist) * force * 0.15
        }

        // Damping
        p.vx *= 0.99
        p.vy *= 0.99

        // Wrap around
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        // Pulse
        const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7

        // Draw particle with glow
        const currentOpacity = p.opacity * pulse * opacityMul
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${currentOpacity * 0.3})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${currentOpacity})`
        ctx.fill()

        // Connect nearby particles
        for (let j = i + 1; j < pts.length; j++) {
          const p2 = pts[j]
          const ddx = p.x - p2.x
          const ddy = p.y - p2.y
          const d = Math.sqrt(ddx * ddx + ddy * ddy)
          if (d < 120) {
            const lineOpacity = (1 - d / 120) * 0.15 * pulse * opacityMul
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${lineOpacity})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animRef.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouse)
    animRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      cancelAnimationFrame(animRef.current)
    }
  }, [initParticles])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
