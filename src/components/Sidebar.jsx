import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../ThemeContext'
import './Sidebar.css'

function ConstellationCanvas({ lessons, activeLesson, completedLessons }) {
  const { theme } = useTheme()
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = canvas.width = 260
    const h = canvas.height = lessons.length * 52 + 40

    const isLight = theme === 'light'
    const lineInactive = isLight ? '#C8C0B4' : '#2a2a4a'
    const nodeInactive = isLight ? '#C8C0B4' : '#2a2a4a'
    const nodeStroke = isLight ? '#AEA89E' : '#3a3a5a'
    const checkColor = isLight ? '#FAF7F0' : '#0f0f1a'
    const dotColor = isLight ? '#2C2A25' : '#fff'

    let t = 0
    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      const activeIdx = lessons.findIndex(l => l.id === activeLesson)

      // Draw path lines
      for (let i = 0; i < lessons.length - 1; i++) {
        const y1 = 30 + i * 52
        const y2 = 30 + (i + 1) * 52
        const x1 = 22
        const x2 = 22

        const isCompleted = completedLessons.has(lessons[i].id)
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2)

        if (isCompleted) {
          gradient.addColorStop(0, lessons[i].color + '88')
          gradient.addColorStop(1, lessons[i + 1].color + '88')
        } else {
          gradient.addColorStop(0, lineInactive)
          gradient.addColorStop(1, lineInactive)
        }

        ctx.beginPath()
        ctx.moveTo(x1, y1)

        // Gentle curve
        const cpx = x1 + Math.sin(i * 0.8) * 8
        ctx.quadraticCurveTo(cpx, (y1 + y2) / 2, x2, y2)
        ctx.strokeStyle = gradient
        ctx.lineWidth = isCompleted ? 2 : 1
        ctx.stroke()

        // Animated pulse traveling down the line
        if (i === activeIdx && !isCompleted) {
          const progress = (Math.sin(t * 2 + i) + 1) / 2
          const py = y1 + (y2 - y1) * progress
          ctx.beginPath()
          ctx.arc(x1, py, 3, 0, Math.PI * 2)
          ctx.fillStyle = lessons[i].color + 'aa'
          ctx.fill()
        }
      }

      // Draw nodes
      for (let i = 0; i < lessons.length; i++) {
        const y = 30 + i * 52
        const x = 22
        const isActive = i === activeIdx
        const isComplete = completedLessons.has(lessons[i].id)
        const color = lessons[i].color

        // Outer glow for active
        if (isActive) {
          const glowSize = 14 + Math.sin(t * 3) * 3
          ctx.beginPath()
          ctx.arc(x, y, glowSize, 0, Math.PI * 2)
          ctx.fillStyle = color + '22'
          ctx.fill()

          ctx.beginPath()
          ctx.arc(x, y, glowSize * 0.7, 0, Math.PI * 2)
          ctx.fillStyle = color + '33'
          ctx.fill()
        }

        // Node circle
        ctx.beginPath()
        ctx.arc(x, y, isActive ? 8 : isComplete ? 7 : 5, 0, Math.PI * 2)

        if (isComplete) {
          ctx.fillStyle = color
        } else if (isActive) {
          ctx.fillStyle = color + 'cc'
        } else {
          ctx.fillStyle = nodeInactive
          ctx.strokeStyle = nodeStroke
          ctx.lineWidth = 1.5
          ctx.stroke()
        }
        ctx.fill()

        // Checkmark for completed
        if (isComplete) {
          ctx.beginPath()
          ctx.moveTo(x - 3, y)
          ctx.lineTo(x - 1, y + 3)
          ctx.lineTo(x + 4, y - 3)
          ctx.strokeStyle = checkColor
          ctx.lineWidth = 2
          ctx.lineCap = 'round'
          ctx.stroke()
        }

        // Inner dot for active
        if (isActive && !isComplete) {
          ctx.beginPath()
          ctx.arc(x, y, 3, 0, Math.PI * 2)
          ctx.fillStyle = dotColor
          ctx.fill()
        }
      }

      t += 0.016
      requestAnimationFrame(animate)
    }
    const id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [lessons, activeLesson, completedLessons, theme])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
    />
  )
}

export default function Sidebar({ lessons, activeLesson, setActiveLesson, isOpen, toggle, completedLessons }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const activeIdx = lessons.findIndex(l => l.id === activeLesson)

  return (
    <motion.aside
      className={`sidebar ${isOpen ? 'open' : 'closed'}`}
      animate={{ x: isOpen ? 0 : -320 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Glassmorphism background layers */}
      <div className="sidebar-glass-bg" />

      <div className="sidebar-header">
        <div className="logo-container">
          <motion.div
            className="logo-orb"
            animate={{
              boxShadow: [
                `0 0 20px ${lessons[activeIdx]?.color}44`,
                `0 0 40px ${lessons[activeIdx]?.color}66`,
                `0 0 20px ${lessons[activeIdx]?.color}44`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="logo-fire">🔥</span>
          </motion.div>
          <div className="logo-text">
            <h2 className="logo-title">PyTorch</h2>
            <div className="logo-subtitle">
              <span className="typing-cursor" />
              Interactive Guide
            </div>
          </div>
        </div>

        {/* XP bar */}
        <div className="xp-bar">
          <div className="xp-bar-track">
            <motion.div
              className="xp-bar-fill"
              animate={{ width: `${(completedLessons.size / lessons.length) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                background: `linear-gradient(90deg, ${lessons[activeIdx]?.color}, ${lessons[Math.min(activeIdx + 1, lessons.length - 1)]?.color})`,
              }}
            />
            <div className="xp-bar-shimmer" />
          </div>
          <div className="xp-text">
            <span className="xp-level">LVL {completedLessons.size}</span>
            <span className="xp-count">{completedLessons.size}/{lessons.length}</span>
          </div>
        </div>
      </div>

      <div className="sidebar-scroll-area">
        <div className="constellation-wrapper">
          <ConstellationCanvas
            lessons={lessons}
            activeLesson={activeLesson}
            completedLessons={completedLessons}
          />

          <div className="nav-items-wrapper">
            {lessons.map((lesson, idx) => {
              const isActive = activeLesson === lesson.id
              const isCompleted = completedLessons.has(lesson.id)

              return (
                <motion.button
                  key={lesson.id}
                  className={`nav-item-v2 ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                  onClick={() => setActiveLesson(lesson.id)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{ '--node-color': lesson.color }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Active indicator glow */}
                  {isActive && (
                    <motion.div
                      className="active-glow"
                      layoutId="activeGlow"
                      style={{ background: `linear-gradient(90deg, ${lesson.color}15, transparent)` }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}

                  <span className="nav-node-spacer" />

                  <div className="nav-content">
                    <span className="nav-icon-v2">{lesson.icon}</span>
                    <span className="nav-label" style={isActive ? { color: lesson.color } : {}}>
                      {lesson.title}
                    </span>
                  </div>

                  {isCompleted && (
                    <motion.span
                      className="nav-check"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      style={{ color: lesson.color }}
                    >
                      ✓
                    </motion.span>
                  )}

                  {/* Tooltip on hover */}
                  <AnimatePresence>
                    {hoveredIdx === idx && !isActive && (
                      <motion.div
                        className="nav-tooltip"
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -5 }}
                        style={{ borderColor: lesson.color + '44' }}
                      >
                        {idx < 12 ? `Lesson ${idx + 1}` : 'Reference'}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="sidebar-footer-v2">
        <div className="footer-stat">
          <span className="footer-stat-value" style={{ color: lessons[activeIdx]?.color }}>
            {Math.round((completedLessons.size / lessons.length) * 100)}%
          </span>
          <span className="footer-stat-label">Mastery</span>
        </div>
        <div className="footer-divider" />
        <div className="footer-stat">
          <span className="footer-stat-value" style={{ color: '#69DB7C' }}>{completedLessons.size}</span>
          <span className="footer-stat-label">Done</span>
        </div>
        <div className="footer-divider" />
        <div className="footer-stat">
          <span className="footer-stat-value" style={{ color: '#FFA94D' }}>{lessons.length - completedLessons.size}</span>
          <span className="footer-stat-label">Left</span>
        </div>
      </div>
    </motion.aside>
  )
}
