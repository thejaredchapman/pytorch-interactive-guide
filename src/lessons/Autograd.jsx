import { useState } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function Autograd({ accentColor, onComplete }) {
  const [gradStep, setGradStep] = useState(0)

  const gradSteps = [
    { label: 'Forward Pass', desc: 'Compute y = x² + 3x + 2 with x = 2.0', value: 'y = (2)² + 3(2) + 2 = 12.0', color: '#4DABF7' },
    { label: 'Compute Gradient', desc: 'dy/dx = 2x + 3', value: 'At x=2: dy/dx = 2(2) + 3 = 7.0', color: '#FFD43B' },
    { label: 'Backward Pass', desc: 'PyTorch computes this automatically!', value: 'x.grad = tensor(7.0) ✓', color: '#69DB7C' },
  ]

  return (
    <div>
      <p className="lesson-intro">
        <strong>Autograd</strong> is PyTorch's automatic differentiation engine — it computes gradients (derivatives) for you.
        This is the magic that makes neural networks learn. Without autograd, you'd need to derive and code every gradient by hand (nightmare!).
      </p>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Why Do We Need Gradients?
        </h2>

        <div className="concept-card">
          <h3>The Core Idea of Learning</h3>
          <p className="desc">
            A neural network learns by adjusting its parameters (weights) to reduce error.
            But <strong>which direction</strong> should it adjust? And <strong>by how much</strong>?
          </p>
          <p className="desc" style={{ marginTop: 12 }}>
            <strong>Gradients answer both questions.</strong> The gradient tells you: "If you increase this weight by a tiny amount,
            how much does the error change?" If the gradient is positive, decreasing the weight reduces error.
            If negative, increasing it reduces error. The magnitude tells you how sensitive the error is to that weight.
          </p>

          <div className="real-world-box">
            <div className="label">🌍 Real-World Analogy</div>
            <p>
              Imagine you're blindfolded on a hill and want to reach the bottom (minimum error).
              The gradient is like feeling the slope under your feet. It tells you which direction is downhill
              and how steep it is. You take a step downhill, feel again, step again. That's gradient descent!
            </p>
          </div>
        </div>
      </div>

      {/* INTERACTIVE GRADIENT VISUALIZATION */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Watch Autograd in Action
        </h2>

        <div className="playground" style={{ borderColor: accentColor + '44' }}>
          <h3><span style={{ color: accentColor }}>🎮</span> Step-by-Step Gradient Computation</h3>

          <div className="step-tracker">
            {gradSteps.map((step, i) => (
              <button
                key={i}
                className={`step-badge ${gradStep >= i ? 'active' : ''}`}
                style={{
                  background: gradStep >= i ? step.color + '22' : 'var(--bg-primary)',
                  color: gradStep >= i ? step.color : 'var(--text-muted)',
                  borderColor: gradStep >= i ? step.color : 'var(--border-color)',
                  border: `2px solid ${gradStep >= i ? step.color : 'var(--border-color)'}`,
                }}
                onClick={() => setGradStep(i)}
              >
                Step {i + 1}: {step.label}
              </button>
            ))}
          </div>

          {gradSteps.slice(0, gradStep + 1).map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              style={{
                background: step.color + '11',
                border: `1px solid ${step.color}33`,
                borderRadius: 10,
                padding: 16,
                marginTop: 12,
              }}
            >
              <div style={{ color: step.color, fontWeight: 700, fontSize: 13, marginBottom: 4 }}>
                {step.label}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 6 }}>{step.desc}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", color: step.color, fontSize: 15 }}>
                {step.value}
              </div>
            </motion.div>
          ))}

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button
              onClick={() => setGradStep(Math.max(0, gradStep - 1))}
              style={{ padding: '8px 16px', borderRadius: 8, border: `1px solid ${accentColor}44`, background: 'transparent', color: accentColor, cursor: 'pointer', fontWeight: 600 }}
            >
              ← Back
            </button>
            <button
              onClick={() => setGradStep(Math.min(gradSteps.length - 1, gradStep + 1))}
              style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: accentColor, color: 'white', cursor: 'pointer', fontWeight: 600 }}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Using Autograd
        </h2>

        <div className="concept-card">
          <h3>requires_grad — Telling PyTorch to Track Gradients</h3>
          <CodeBlock
            code={`import torch

# requires_grad=True tells PyTorch: "I want to compute gradients for this!"
x = torch.tensor(2.0, requires_grad=True)

# Forward pass: compute the function
y = x**2 + 3*x + 2  # y = x² + 3x + 2

print(f"x = {x}")
print(f"y = {y}")  # y = 4 + 6 + 2 = 12

# Backward pass: compute all gradients
y.backward()

# The gradient dy/dx is stored in x.grad
# Analytically: dy/dx = 2x + 3 = 2(2) + 3 = 7
print(f"dy/dx = {x.grad}")  # tensor(7.)

# IMPORTANT: Gradients accumulate! Always zero them before the next backward pass.
x.grad.zero_()  # Reset gradient to 0`}
            output={`x = tensor(2., requires_grad=True)
y = 12.0
dy/dx = tensor(7.)`}
            filename="autograd_basics.py"
          />

          <div className="callout warning">
            <span className="callout-icon">⚠️</span>
            <div className="callout-content">
              <h4>Critical Gotcha: Gradients Accumulate!</h4>
              <p>
                If you call <code>.backward()</code> twice without zeroing gradients, the second gradient
                gets ADDED to the first one. This is by design (some advanced techniques use it),
                but in normal training you must call <code>optimizer.zero_grad()</code> before each step.
                Forgetting this is one of the most common PyTorch bugs!
              </p>
            </div>
          </div>
        </div>

        <div className="concept-card">
          <h3>Computational Graph — How PyTorch Tracks Operations</h3>
          <CodeBlock
            code={`# PyTorch builds a graph of operations as you compute
a = torch.tensor(3.0, requires_grad=True)
b = torch.tensor(4.0, requires_grad=True)

# Each operation creates a node in the graph
c = a * b        # c = 12, grad_fn=MulBackward
d = c + a        # d = 15, grad_fn=AddBackward
e = d ** 2       # e = 225, grad_fn=PowBackward

print(f"e = {e}")
print(f"e.grad_fn = {e.grad_fn}")  # Shows the last operation

# Backward traces through the ENTIRE graph
e.backward()

# Chain rule computes all gradients automatically:
# de/da = de/dd * dd/dc * dc/da + de/dd * dd/da
# = 2d * b + 2d * 1 = 2(15)(4) + 2(15) = 120 + 30 = 150
print(f"de/da = {a.grad}")  # tensor(150.)
print(f"de/db = {b.grad}")  # de/db = 2d * a = 2(15)(3) = 90`}
            output={`e = tensor(225., grad_fn=<PowBackward0>)
e.grad_fn = <PowBackward0 object at 0x...>
de/da = tensor(150.)
de/db = tensor(90.)`}
            filename="comp_graph.py"
          />
        </div>

        <div className="concept-card">
          <h3>torch.no_grad() — When You DON'T Want Gradients</h3>
          <CodeBlock
            code={`# During inference (prediction), you don't need gradients
# no_grad() saves memory and speeds things up

model = torch.nn.Linear(10, 5)
x = torch.randn(32, 10)

# Training mode — gradients tracked (default)
output = model(x)
print(f"With grad tracking: {output.requires_grad}")  # True

# Inference mode — no gradient tracking
with torch.no_grad():
    output = model(x)
    print(f"No grad: {output.requires_grad}")  # False

# Alternative: even faster for pure inference
with torch.inference_mode():
    output = model(x)
    print(f"Inference mode: {output.requires_grad}")  # False

# You can also detach individual tensors from the graph
z = output.detach()  # z is a new tensor, no gradient connection`}
            output={`With grad tracking: True
No grad: False
Inference mode: False`}
            filename="no_grad.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ no_grad vs inference_mode vs detach</div>
            <p>
              <strong>torch.no_grad()</strong> — Context manager. Disables gradient computation for all tensors inside. Use during validation/testing.<br /><br />
              <strong>torch.inference_mode()</strong> — Newer, faster version of no_grad. Use this for pure inference (production). Slightly more restrictive but more efficient.<br /><br />
              <strong>tensor.detach()</strong> — Creates a new tensor disconnected from the computation graph. The values are shared but gradients don't flow through. Use when you need to use a computed value without tracking its history.
            </p>
          </div>
        </div>
      </div>

      <Quiz
        question="You're training a model and notice the loss decreases then suddenly explodes. Your training loop has: output = model(x), loss = criterion(output, y), loss.backward(), optimizer.step(). What's likely missing?"
        options={[
          "model.train()",
          "optimizer.zero_grad() before backward()",
          "torch.no_grad() around the forward pass",
          "loss.requires_grad = True",
        ]}
        correctIndex={1}
        explanation="Without optimizer.zero_grad(), gradients accumulate across batches. After many batches, the accumulated gradients become huge, causing the optimizer to make massive updates that explode the loss. The correct order is: zero_grad() → forward → backward → step."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
