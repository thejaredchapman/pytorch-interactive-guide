import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'

function getColor(value, maxVal) {
  const normalized = Math.abs(value) / Math.max(maxVal, 1)
  const hue = value >= 0 ? 200 + normalized * 60 : 0 + normalized * 30
  const sat = 50 + normalized * 40
  const light = 20 + normalized * 30
  return `hsl(${hue}, ${sat}%, ${light}%)`
}

function useIsMobile(breakpoint = 480) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= breakpoint)
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [breakpoint])
  return isMobile
}

export default function InteractiveTensor({ accentColor }) {
  const isMobile = useIsMobile()
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(4)
  const [fillType, setFillType] = useState('random')
  const [key, setKey] = useState(0)

  const data = useMemo(() => {
    const generate = () => {
      switch (fillType) {
        case 'zeros': return 0
        case 'ones': return 1
        case 'arange': return null // handled below
        case 'random': return +(Math.random() * 2 - 1).toFixed(2)
        default: return 0
      }
    }
    return Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) =>
        fillType === 'arange' ? r * cols + c : generate()
      )
    )
  }, [rows, cols, fillType, key])

  const maxVal = Math.max(...data.flat().map(Math.abs))

  const getCode = () => {
    switch (fillType) {
      case 'zeros': return `torch.zeros(${rows}, ${cols})`
      case 'ones': return `torch.ones(${rows}, ${cols})`
      case 'arange': return `torch.arange(${rows * cols}).reshape(${rows}, ${cols})`
      case 'random': return `torch.randn(${rows}, ${cols})`
      default: return ''
    }
  }

  return (
    <div className="playground" style={{ borderColor: accentColor + '44' }}>
      <h3>
        <span style={{ color: accentColor }}>🎮</span> Interactive Tensor Builder
      </h3>

      <div className="playground-controls">
        <label>
          Rows: {rows}
          <input type="range" min={1} max={6} value={rows} onChange={e => setRows(+e.target.value)} />
        </label>
        <label>
          Columns: {cols}
          <input type="range" min={1} max={8} value={cols} onChange={e => setCols(+e.target.value)} />
        </label>
        <label>
          Fill Type
          <select value={fillType} onChange={e => setFillType(e.target.value)}>
            <option value="random">torch.randn (random)</option>
            <option value="zeros">torch.zeros</option>
            <option value="ones">torch.ones</option>
            <option value="arange">torch.arange</option>
          </select>
        </label>
        <label>
          &nbsp;
          <button
            style={{ background: accentColor }}
            onClick={() => setKey(k => k + 1)}
          >
            🔄 Regenerate
          </button>
        </label>
      </div>

      <div style={{ marginBottom: 12, fontFamily: "'JetBrains Mono', monospace", fontSize: isMobile ? 12 : 13, color: accentColor, overflowWrap: 'break-word' }}>
        &gt;&gt;&gt; x = {getCode()}
      </div>

      <div style={{ marginBottom: 12, fontSize: isMobile ? 12 : 13, color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', gap: isMobile ? '4px 12px' : '0' }}>
        <span>Shape: <strong style={{ color: 'var(--text-primary)' }}>torch.Size([{rows}, {cols}])</strong></span>
        {!isMobile && <span>&nbsp;&nbsp;|&nbsp;&nbsp;</span>}
        <span>dtype: <strong style={{ color: 'var(--text-primary)' }}>{fillType === 'arange' ? 'torch.int64' : 'torch.float32'}</strong></span>
        {!isMobile && <span>&nbsp;&nbsp;|&nbsp;&nbsp;</span>}
        <span>Elements: <strong style={{ color: 'var(--text-primary)' }}>{rows * cols}</strong></span>
      </div>

      <div className="tensor-grid">
        {data.map((row, r) => (
          <div className="tensor-row" key={r}>
            {row.map((val, c) => (
              <motion.div
                key={`${r}-${c}-${key}`}
                className="cell"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: (r * cols + c) * 0.03 }}
                style={{
                  background: getColor(val, maxVal),
                  width: isMobile ? 38 : 52,
                  height: isMobile ? 32 : 40,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 6,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: isMobile ? 10 : 12,
                  fontWeight: 600,
                  color: 'white',
                  cursor: 'default',
                }}
                title={`tensor[${r}][${c}] = ${val}`}
              >
                {val}
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-muted)' }}>
        💡 Hover over cells to see their index. Drag sliders to change shape. Colors represent value magnitude (blue = positive, red = negative).
      </div>
    </div>
  )
}
