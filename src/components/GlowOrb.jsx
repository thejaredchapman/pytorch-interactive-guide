import { useEffect, useRef } from 'react'

export default function GlowOrb({ color = '#FF6B6B', size = 400, top, left, right, bottom, delay = 0, theme = 'dark' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let t = delay
    const animate = () => {
      t += 0.003
      const x = Math.sin(t * 0.7) * 30
      const y = Math.cos(t * 0.5) * 20
      const scale = 0.9 + Math.sin(t * 0.3) * 0.1
      el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
      requestAnimationFrame(animate)
    }
    const id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [delay])

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}${theme === 'light' ? '10' : '18'} 0%, ${color}${theme === 'light' ? '05' : '08'} 40%, transparent 70%)`,
        filter: 'blur(60px)',
        pointerEvents: 'none',
        zIndex: 0,
        top,
        left,
        right,
        bottom,
      }}
    />
  )
}
