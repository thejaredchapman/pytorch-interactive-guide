import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from './ThemeContext'
import ParticleField from './components/ParticleField'
import GlowOrb from './components/GlowOrb'
import Sidebar from './components/Sidebar'
import TensorBasics from './lessons/TensorBasics'
import TensorOperations from './lessons/TensorOperations'
import Autograd from './lessons/Autograd'
import BuildingNeuralNets from './lessons/BuildingNeuralNets'
import LossFunctions from './lessons/LossFunctions'
import Optimizers from './lessons/Optimizers'
import DataLoading from './lessons/DataLoading'
import TrainingLoop from './lessons/TrainingLoop'
import CNNLesson from './lessons/CNNLesson'
import RNNLesson from './lessons/RNNLesson'
import TransferLearning from './lessons/TransferLearning'
import RealWorldProjects from './lessons/RealWorldProjects'
import MathForML from './lessons/MathForML'
import FunctionComparisons from './lessons/FunctionComparisons'
import ProjectsRoadmap from './lessons/ProjectsRoadmap'
import './App.css'

const lessons = [
  { id: 'tensors', title: '1. Tensor Basics', icon: '🧱', component: TensorBasics, color: '#FF6B6B' },
  { id: 'operations', title: '2. Tensor Operations', icon: '⚡', component: TensorOperations, color: '#FFA94D' },
  { id: 'autograd', title: '3. Autograd & Gradients', icon: '🔄', component: Autograd, color: '#FFD43B' },
  { id: 'neural-nets', title: '4. Building Neural Nets', icon: '🧠', component: BuildingNeuralNets, color: '#69DB7C' },
  { id: 'loss', title: '5. Loss Functions', icon: '📉', component: LossFunctions, color: '#38D9A9' },
  { id: 'optimizers', title: '6. Optimizers', icon: '🎯', component: Optimizers, color: '#4DABF7' },
  { id: 'data', title: '7. Data Loading', icon: '📦', component: DataLoading, color: '#748FFC' },
  { id: 'training', title: '8. Training Loop', icon: '🏋️', component: TrainingLoop, color: '#9775FA' },
  { id: 'cnn', title: '9. CNNs', icon: '👁️', component: CNNLesson, color: '#DA77F2' },
  { id: 'rnn', title: '10. RNNs & LSTMs', icon: '📝', component: RNNLesson, color: '#F783AC' },
  { id: 'transfer', title: '11. Transfer Learning', icon: '🔀', component: TransferLearning, color: '#FF8787' },
  { id: 'projects', title: '12. Real-World Projects', icon: '🚀', component: RealWorldProjects, color: '#FFC078' },
  { id: 'comparisons', title: 'Function Comparisons', icon: '⚖️', component: FunctionComparisons, color: '#63E6BE' },
  { id: 'math', title: 'Math for ML', icon: '📐', component: MathForML, color: '#74C0FC' },
  { id: 'roadmap', title: '10 Project Roadmap', icon: '🗺️', component: ProjectsRoadmap, color: '#FF9F43' },
]

const pageVariants = {
  initial: { opacity: 0, y: 40, scale: 0.98, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -30, scale: 0.98, filter: 'blur(8px)' },
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= breakpoint)
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [breakpoint])
  return isMobile
}

function App() {
  const { theme, toggleTheme } = useTheme()
  const isMobile = useIsMobile()
  const [activeLesson, setActiveLesson] = useState('tensors')
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768)
  const [completedLessons, setCompletedLessons] = useState(new Set())
  const [mouseGlow, setMouseGlow] = useState({ x: 0, y: 0 })
  const mainRef = useRef(null)
  const scrollRef = useRef(null)

  const handleLessonChange = (id) => {
    setActiveLesson(id)
    if (isMobile) setSidebarOpen(false)
  }

  const activeIdx = lessons.findIndex(l => l.id === activeLesson)
  const ActiveComponent = lessons[activeIdx]?.component
  const activeColor = lessons[activeIdx]?.color
  const prevColor = lessons[Math.max(0, activeIdx - 1)]?.color
  const nextColor = lessons[Math.min(lessons.length - 1, activeIdx + 1)]?.color

  const markComplete = (id) => {
    setCompletedLessons(prev => new Set([...prev, id]))
  }

  // Mouse glow tracker for the top bar
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMouseGlow({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  // Scroll to top on lesson change
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeLesson])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault()
        const next = Math.min(activeIdx + 1, lessons.length - 1)
        handleLessonChange(lessons[next].id)
      }
      if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        const prev = Math.max(activeIdx - 1, 0)
        handleLessonChange(lessons[prev].id)
      }
      if (e.key === 'b') {
        setSidebarOpen(p => !p)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIdx])

  return (
    <div className="app">
      {/* Living Background */}
      <ParticleField activeColor={activeColor} theme={theme} />
      <GlowOrb color={activeColor} size={600} top="-200px" right="-200px" delay={0} theme={theme} />
      <GlowOrb color={prevColor} size={500} bottom="-150px" left="-150px" delay={2} theme={theme} />
      <GlowOrb color={nextColor} size={400} top="40%" right="10%" delay={4} theme={theme} />

      <Sidebar
        lessons={lessons}
        activeLesson={activeLesson}
        setActiveLesson={handleLessonChange}
        isOpen={sidebarOpen}
        toggle={() => setSidebarOpen(!sidebarOpen)}
        completedLessons={completedLessons}
      />

      {/* Mobile backdrop overlay */}
      <AnimatePresence>
        {isMobile && sidebarOpen && (
          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <main
        className={`main-content ${sidebarOpen ? '' : 'expanded'}`}
        ref={mainRef}
      >
        {/* Glassmorphism Top Bar */}
        <div className="top-bar-v2" onMouseMove={handleMouseMove}>
          {/* Mouse-following highlight */}
          <div
            className="top-bar-glow"
            style={{
              background: `radial-gradient(300px circle at ${mouseGlow.x}px ${mouseGlow.y}px, ${activeColor}15, transparent)`,
            }}
          />

          <div className="top-bar-content">
            <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <motion.div
                animate={{ rotate: sidebarOpen ? 0 : 180 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </motion.div>
            </button>

            <div className="top-bar-center">
              <motion.div
                className="lesson-badge"
                style={{
                  background: `linear-gradient(135deg, ${activeColor}20, ${activeColor}05)`,
                  borderColor: activeColor + '30',
                }}
                key={activeLesson}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <span className="lesson-badge-icon">{lessons[activeIdx]?.icon}</span>
                <span className="lesson-badge-text">{lessons[activeIdx]?.title}</span>
                <span className="lesson-badge-num" style={{ color: activeColor }}>
                  {activeIdx < 12 ? `${activeIdx + 1}/12` : 'REF'}
                </span>
              </motion.div>
            </div>

            <div className="top-bar-right">
              <motion.button
                className="theme-toggle"
                onClick={toggleTheme}
                whileTap={{ scale: 0.9 }}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </motion.button>
              <div className="shortcut-hints">
                <kbd>↑</kbd><kbd>↓</kbd> nav
                <kbd>B</kbd> sidebar
              </div>
              <motion.div
                className="streak-counter"
                style={{ borderColor: activeColor + '40' }}
                animate={{
                  boxShadow: completedLessons.size > 0
                    ? [`0 0 0px ${activeColor}00`, `0 0 12px ${activeColor}33`, `0 0 0px ${activeColor}00`]
                    : 'none',
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="streak-fire">🔥</span>
                <span className="streak-num">{completedLessons.size}</span>
              </motion.div>
            </div>
          </div>

          {/* Animated gradient bottom border */}
          <motion.div
            className="top-bar-border"
            style={{ background: `linear-gradient(90deg, transparent, ${activeColor}, transparent)` }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>

        {/* Lesson Content with Page Transitions */}
        <div className="lesson-scroll-wrapper" ref={scrollRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLesson}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="lesson-container"
            >
              {ActiveComponent && (
                <ActiveComponent
                  accentColor={activeColor}
                  onComplete={() => markComplete(activeLesson)}
                />
              )}

              {/* Bottom navigation */}
              <div className="lesson-nav-footer">
                {activeIdx > 0 && (
                  <button
                    className="nav-footer-btn prev"
                    onClick={() => handleLessonChange(lessons[activeIdx - 1].id)}
                    style={{ '--btn-color': lessons[activeIdx - 1].color }}
                  >
                    <span className="nav-footer-arrow">←</span>
                    <div>
                      <span className="nav-footer-label">Previous</span>
                      <span className="nav-footer-title">{lessons[activeIdx - 1].title}</span>
                    </div>
                  </button>
                )}
                <div style={{ flex: 1 }} />
                {activeIdx < lessons.length - 1 && (
                  <button
                    className="nav-footer-btn next"
                    onClick={() => handleLessonChange(lessons[activeIdx + 1].id)}
                    style={{ '--btn-color': lessons[activeIdx + 1].color }}
                  >
                    <div style={{ textAlign: 'right' }}>
                      <span className="nav-footer-label">Next</span>
                      <span className="nav-footer-title">{lessons[activeIdx + 1].title}</span>
                    </div>
                    <span className="nav-footer-arrow">→</span>
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

export default App
