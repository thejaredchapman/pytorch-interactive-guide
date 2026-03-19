import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function Optimizers({ accentColor, onComplete }) {
  const [lrValue, setLrValue] = useState(0.01)
  const [steps, setSteps] = useState([])
  const [position, setPosition] = useState(4.0)

  const simulateGD = useCallback(() => {
    let pos = 4.0
    const newSteps = [{ step: 0, pos, loss: pos * pos }]
    for (let i = 1; i <= 20; i++) {
      const gradient = 2 * pos
      pos = pos - lrValue * gradient
      newSteps.push({ step: i, pos: +pos.toFixed(4), loss: +(pos * pos).toFixed(4) })
    }
    setSteps(newSteps)
    setPosition(pos)
  }, [lrValue])

  return (
    <div>
      <p className="lesson-intro">
        Optimizers use gradients to update model parameters. They're the "how" of learning —
        the gradient tells you which direction to go, and the optimizer decides the step size and strategy.
      </p>

      {/* INTERACTIVE GD SIMULATOR */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Interactive: Gradient Descent Simulator
        </h2>

        <div className="playground" style={{ borderColor: accentColor + '44' }}>
          <h3><span style={{ color: accentColor }}>🎮</span> Watch Gradient Descent Minimize f(x) = x²</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
            Adjust the learning rate and see how it affects convergence. Too small = slow. Too large = overshoots!
          </p>

          <div className="playground-controls">
            <label>
              Learning Rate: {lrValue}
              <input
                type="range"
                min={0.001}
                max={1.1}
                step={0.001}
                value={lrValue}
                onChange={e => setLrValue(+e.target.value)}
              />
            </label>
            <label>
              &nbsp;
              <button style={{ background: accentColor }} onClick={simulateGD}>
                ▶ Run Gradient Descent
              </button>
            </label>
          </div>

          {steps.length > 0 && (
            <>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 16 }}>
                {steps.slice(0, 15).map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    style={{
                      padding: '4px 8px',
                      borderRadius: 6,
                      fontSize: 11,
                      fontFamily: "'JetBrains Mono', monospace",
                      background: `hsl(${120 - Math.min(s.loss * 8, 120)}, 60%, 20%)`,
                      border: `1px solid hsl(${120 - Math.min(s.loss * 8, 120)}, 60%, 35%)`,
                      color: `hsl(${120 - Math.min(s.loss * 8, 120)}, 60%, 70%)`,
                    }}
                  >
                    x={s.pos} L={s.loss}
                  </motion.div>
                ))}
              </div>

              <div className="playground-output">
                {lrValue > 1.0
                  ? '💥 DIVERGED! Learning rate too high — the optimizer overshot and the loss exploded!'
                  : lrValue > 0.5
                  ? '⚠️ Oscillating! Learning rate is high — bouncing around but slowly converging.'
                  : lrValue < 0.005
                  ? '🐢 Very slow convergence. Learning rate too small — will eventually get there but takes forever.'
                  : `✅ Nice convergence! Final position: ${position.toFixed(6)}, Loss: ${(position * position).toFixed(6)}`}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          The Main Optimizers
        </h2>

        <div className="concept-card">
          <h3 style={{ color: '#FF6B6B' }}>SGD — Stochastic Gradient Descent</h3>
          <p className="desc">The simplest optimizer: weight = weight - lr × gradient. Add momentum for better performance.</p>
          <CodeBlock
            code={`import torch.optim as optim

model = torch.nn.Linear(10, 5)

# Basic SGD
optimizer = optim.SGD(model.parameters(), lr=0.01)

# SGD with momentum (almost always better!)
# Momentum = "remember the direction you were going"
# Like a ball rolling downhill — it builds up speed
optimizer = optim.SGD(model.parameters(), lr=0.01, momentum=0.9)

# SGD with momentum + weight decay (L2 regularization)
optimizer = optim.SGD(model.parameters(), lr=0.01, momentum=0.9, weight_decay=1e-4)`}
            filename="sgd.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 When to Use SGD</div>
            <p>
              SGD with momentum is still the gold standard for <strong>training image classifiers</strong>
              (ResNet, EfficientNet). It often generalizes better than Adam for vision tasks.
              Most state-of-the-art ImageNet results use SGD.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3 style={{ color: '#4DABF7' }}>Adam — The Default Choice</h3>
          <p className="desc">
            Combines momentum with per-parameter adaptive learning rates. Each parameter gets
            its own effective learning rate based on its gradient history.
          </p>
          <CodeBlock
            code={`# Adam — Adaptive Moment Estimation
# The most popular optimizer. Works well out-of-the-box.
optimizer = optim.Adam(model.parameters(), lr=0.001)

# AdamW — Adam with decoupled weight decay (RECOMMENDED over Adam!)
# Fixes a subtle bug in Adam's weight decay implementation
optimizer = optim.AdamW(model.parameters(), lr=0.001, weight_decay=0.01)

# Why AdamW over Adam?
# Adam: weight_decay is added to gradient → interacts poorly with momentum
# AdamW: weight_decay is applied directly to weights → cleaner, more predictable
# Always prefer AdamW when available!`}
            filename="adam.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 When to Use Adam/AdamW</div>
            <p>
              AdamW is the default for <strong>NLP and Transformers</strong> (BERT, GPT, LLaMA all use it).
              It's also great for <strong>getting started quickly</strong> — it's forgiving of learning rate choice
              and converges fast. When in doubt, start with AdamW.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Comparison Table</h3>
          <table className="comparison-table">
            <thead>
              <tr>
                <th style={{ color: accentColor }}>Optimizer</th>
                <th>Learning Rate</th>
                <th>Best For</th>
                <th>Pros/Cons</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SGD + Momentum</strong></td>
                <td>0.01 - 0.1</td>
                <td>Vision (CNNs)</td>
                <td>Best generalization, but needs LR tuning</td>
              </tr>
              <tr>
                <td><strong>Adam</strong></td>
                <td>0.001</td>
                <td>General purpose</td>
                <td>Easy to use, fast convergence, can overfit</td>
              </tr>
              <tr>
                <td><strong>AdamW</strong></td>
                <td>0.001</td>
                <td>Transformers, NLP</td>
                <td>Like Adam but better weight decay. Preferred.</td>
              </tr>
              <tr>
                <td><strong>RMSprop</strong></td>
                <td>0.001</td>
                <td>RNNs</td>
                <td>Good for non-stationary problems</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Learning Rate Scheduling
        </h2>

        <div className="concept-card">
          <h3>Why Change the Learning Rate During Training?</h3>
          <p className="desc">
            Start with a large learning rate to make fast progress, then shrink it to fine-tune.
            Like driving fast on the highway, then slowing down as you approach your destination.
          </p>
          <CodeBlock
            code={`from torch.optim.lr_scheduler import StepLR, CosineAnnealingLR, OneCycleLR

optimizer = optim.AdamW(model.parameters(), lr=0.001)

# StepLR — reduce LR by a factor every N epochs
# Simple and effective. Good starting point.
scheduler = StepLR(optimizer, step_size=30, gamma=0.1)
# After 30 epochs: 0.001 → 0.0001, after 60: → 0.00001

# CosineAnnealing — smooth cosine curve from max to min LR
# Elegant, smooth decay. Popular in modern papers.
scheduler = CosineAnnealingLR(optimizer, T_max=100, eta_min=1e-6)

# OneCycleLR — warmup then decay (currently most popular!)
# Starts low, increases to max_lr, then decays to near zero
scheduler = OneCycleLR(optimizer, max_lr=0.01, total_steps=1000)

# Usage in training loop:
# for epoch in range(epochs):
#     train(...)
#     scheduler.step()  # Update learning rate`}
            filename="schedulers.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ Which Scheduler to Use?</div>
            <p>
              <strong>Starting out?</strong> Use <code>StepLR</code> — simple and effective.<br />
              <strong>Want best results?</strong> Use <code>CosineAnnealingLR</code> or <code>OneCycleLR</code>.<br />
              <strong>Training Transformers?</strong> Use linear warmup + cosine decay (what GPT/BERT use).
            </p>
          </div>
        </div>
      </div>

      <Quiz
        question="You're training a Transformer language model. Which optimizer + settings should you start with?"
        options={[
          "SGD with lr=0.1 and momentum=0.9",
          "AdamW with lr=0.001 and weight_decay=0.01",
          "Adam with lr=0.01, no weight decay",
          "RMSprop with lr=0.001",
        ]}
        correctIndex={1}
        explanation="AdamW is the standard for Transformers. lr=0.001 (or 3e-4 for fine-tuning) with weight_decay=0.01 is the go-to starting config used by GPT, BERT, LLaMA, and virtually every modern language model. SGD works but requires much more tuning for Transformers."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
