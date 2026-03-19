import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Quiz({ question, options, correctIndex, explanation, accentColor }) {
  const [selected, setSelected] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const handleSelect = (index) => {
    if (selected !== null) return
    setSelected(index)
    setShowExplanation(true)
  }

  const isCorrect = selected === correctIndex

  return (
    <div className="quiz-section">
      <h3>
        <span style={{ color: accentColor || '#FFD43B' }}>🧪</span> Quick Check
      </h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 18, fontSize: 14.5, lineHeight: 1.7 }}>
        {question}
      </p>
      {options.map((opt, i) => {
        const isThisCorrect = i === correctIndex
        const isThisSelected = i === selected
        const isAnswered = selected !== null

        return (
          <motion.button
            key={i}
            className={`quiz-option ${
              isAnswered
                ? isThisCorrect
                  ? 'correct'
                  : isThisSelected
                  ? 'incorrect'
                  : 'disabled'
                : ''
            }`}
            onClick={() => handleSelect(i)}
            whileHover={!isAnswered ? { scale: 1.01, x: 6 } : {}}
            whileTap={!isAnswered ? { scale: 0.99 } : {}}
            layout
          >
            <motion.span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 26,
                height: 26,
                borderRadius: 8,
                marginRight: 12,
                fontWeight: 800,
                fontSize: 12,
                flexShrink: 0,
                background: isAnswered && isThisCorrect
                  ? 'rgba(105, 219, 124, 0.15)'
                  : isAnswered && isThisSelected
                  ? 'rgba(255, 107, 107, 0.15)'
                  : 'rgba(255, 255, 255, 0.04)',
                color: isAnswered && isThisCorrect
                  ? '#69DB7C'
                  : isAnswered && isThisSelected
                  ? '#FF6B6B'
                  : 'rgba(255,255,255,0.3)',
                border: `1px solid ${
                  isAnswered && isThisCorrect
                    ? 'rgba(105, 219, 124, 0.3)'
                    : isAnswered && isThisSelected
                    ? 'rgba(255, 107, 107, 0.3)'
                    : 'rgba(255,255,255,0.06)'
                }`,
              }}
              animate={isAnswered && isThisCorrect ? {
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              } : {}}
            >
              {isAnswered && isThisCorrect ? '✓' : isAnswered && isThisSelected ? '✕' : String.fromCharCode(65 + i)}
            </motion.span>
            {opt}
          </motion.button>
        )
      })}

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            className={`quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`}
            initial={{ opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <motion.span
                style={{ fontSize: 20 }}
                animate={isCorrect ? { rotate: [0, 15, -15, 0] } : { x: [0, -3, 3, -3, 0] }}
                transition={{ duration: 0.4 }}
              >
                {isCorrect ? '🎉' : '💡'}
              </motion.span>
              <strong style={{ fontSize: 14, letterSpacing: '-0.2px' }}>
                {isCorrect ? 'Nailed it!' : 'Not quite — but great learning moment!'}
              </strong>
            </div>
            {explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
