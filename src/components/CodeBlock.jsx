import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function CodeBlock({ code, output, filename, language = 'python' }) {
  const [copied, setCopied] = useState(false)
  const [showOutput, setShowOutput] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  // Intersection observer for scroll-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // Auto-show output after delay
  useEffect(() => {
    if (isVisible && output) {
      const timer = setTimeout(() => setShowOutput(true), 600)
      return () => clearTimeout(timer)
    }
  }, [isVisible, output])

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      ref={ref}
      className="code-block"
      initial={{ opacity: 0, y: 16 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="code-header">
        <span className="filename">
          <span style={{ marginLeft: 28 }}>{filename || 'example.py'}</span>
        </span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="lang-badge">{language}</span>
          <motion.button
            onClick={handleCopy}
            whileTap={{ scale: 0.9 }}
            style={{
              background: copied ? 'rgba(105, 219, 124, 0.1)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${copied ? 'rgba(105, 219, 124, 0.3)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: 8,
              padding: '4px 12px',
              color: copied ? '#69DB7C' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              fontSize: 11,
              fontWeight: 700,
              transition: 'all 0.25s',
              fontFamily: 'inherit',
              letterSpacing: '0.3px',
            }}
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </motion.button>
        </div>
      </div>

      <div className="code-body">
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: '18px',
            background: 'transparent',
            fontSize: '13px',
            lineHeight: '1.65',
          }}
          showLineNumbers={code.split('\n').length > 5}
          lineNumberStyle={{ color: 'rgba(255,255,255,0.1)', fontSize: '11px', marginRight: '12px' }}
        >
          {code}
        </SyntaxHighlighter>
      </div>

      <AnimatePresence>
        {output && showOutput && (
          <motion.div
            className="code-output"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <span className="output-label">Output</span>
            {output}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
