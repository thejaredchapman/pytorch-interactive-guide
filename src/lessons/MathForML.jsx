import { useState } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function MathForML({ accentColor, onComplete }) {
  const [activeTopic, setActiveTopic] = useState('linear-algebra')
  const [dotA, setDotA] = useState([2, 3])
  const [dotB, setDotB] = useState([4, 1])

  const topics = [
    { id: 'linear-algebra', label: 'Linear Algebra' },
    { id: 'calculus', label: 'Calculus & Gradients' },
    { id: 'probability', label: 'Probability & Stats' },
    { id: 'optimization', label: 'Optimization' },
    { id: 'information', label: 'Information Theory' },
  ]

  const dotProduct = dotA[0] * dotB[0] + dotA[1] * dotB[1]
  const magA = Math.sqrt(dotA[0] ** 2 + dotA[1] ** 2)
  const magB = Math.sqrt(dotB[0] ** 2 + dotB[1] ** 2)
  const cosAngle = dotProduct / (magA * magB)

  return (
    <div>
      <p className="lesson-intro">
        You don't need a PhD in math to do deep learning — but understanding the core concepts
        makes everything click. This section explains the math simply, with real-world examples
        for every concept. No scary notation — just intuition.
      </p>

      <div className="tab-bar">
        {topics.map(t => (
          <button
            key={t.id}
            className={`tab-btn ${activeTopic === t.id ? 'active' : ''}`}
            style={activeTopic === t.id ? { background: accentColor } : {}}
            onClick={() => setActiveTopic(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* LINEAR ALGEBRA */}
      {/* ═══════════════════════════════════════════════════ */}
      {activeTopic === 'linear-algebra' && (
        <div>
          <div className="section">
            <h2 className="section-title">
              <span className="dot" style={{ background: accentColor }} />
              Vectors — The Building Blocks
            </h2>

            <div className="concept-card">
              <h3>What's a Vector? (It's Just a List of Numbers)</h3>
              <p className="desc">
                A vector is an ordered list of numbers. In ML, vectors represent <strong>features</strong> —
                the characteristics that describe a data point.
              </p>

              <div className="real-world-box">
                <div className="label">🌍 Real-World Examples</div>
                <p>
                  <strong>A house</strong> = [1500 sqft, 3 bedrooms, 2 bathrooms, 2005 year] — a 4D vector<br />
                  <strong>A word</strong> = [0.23, -0.45, 0.89, ...] — a 300D embedding vector (Word2Vec)<br />
                  <strong>An image pixel</strong> = [255, 128, 0] — a 3D vector (RGB color)<br />
                  <strong>A user</strong> = [age, income, clicks, time_on_site, ...] — feature vector
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Dot Product — Measuring Similarity</h3>
              <p className="desc">
                The dot product tells you how "aligned" two vectors are. It's the most fundamental
                operation in neural networks — every neuron computes a dot product!
              </p>

              <div className="math-formula">
                a · b = a₁b₁ + a₂b₂ + ... + aₙbₙ
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  The dot product measures how much two vectors "agree."
                  If both point the same direction → large positive number.
                  If perpendicular (unrelated) → zero.
                  If opposite → large negative number.
                </p>
              </div>

              {/* INTERACTIVE DOT PRODUCT */}
              <div className="playground" style={{ borderColor: accentColor + '44', marginTop: 16 }}>
                <h3><span style={{ color: accentColor }}>🎮</span> Interactive Dot Product Calculator</h3>

                <div className="playground-controls">
                  <label>
                    a₁ = {dotA[0]}
                    <input type="range" min={-5} max={5} step={1} value={dotA[0]}
                      onChange={e => setDotA([+e.target.value, dotA[1]])} />
                  </label>
                  <label>
                    a₂ = {dotA[1]}
                    <input type="range" min={-5} max={5} step={1} value={dotA[1]}
                      onChange={e => setDotA([dotA[0], +e.target.value])} />
                  </label>
                  <label>
                    b₁ = {dotB[0]}
                    <input type="range" min={-5} max={5} step={1} value={dotB[0]}
                      onChange={e => setDotB([+e.target.value, dotB[1]])} />
                  </label>
                  <label>
                    b₂ = {dotB[1]}
                    <input type="range" min={-5} max={5} step={1} value={dotB[1]}
                      onChange={e => setDotB([dotB[0], +e.target.value])} />
                  </label>
                </div>

                <div className="playground-output">
                  {`a = [${dotA[0]}, ${dotA[1]}]    b = [${dotB[0]}, ${dotB[1]}]

Dot Product: (${dotA[0]})(${dotB[0]}) + (${dotA[1]})(${dotB[1]}) = ${dotProduct}

|a| = ${magA.toFixed(2)}    |b| = ${magB.toFixed(2)}
Cosine Similarity: ${(magA === 0 || magB === 0) ? 'undefined' : cosAngle.toFixed(4)}
Angle: ${(magA === 0 || magB === 0) ? 'undefined' : (Math.acos(Math.max(-1, Math.min(1, cosAngle))) * 180 / Math.PI).toFixed(1)}°

${dotProduct > 0 ? '✅ Vectors point in similar directions (positive similarity)' :
  dotProduct < 0 ? '🔴 Vectors point in opposite directions (negative similarity)' :
  '⬜ Vectors are perpendicular (no similarity)'}`}
                </div>
              </div>

              <div className="real-world-box" style={{ marginTop: 16 }}>
                <div className="label">🌍 Where Dot Products Are Used in ML</div>
                <p>
                  <strong>Every neuron</strong>: output = dot_product(weights, inputs) + bias<br />
                  <strong>Attention in Transformers</strong>: similarity = dot_product(query, key) — this is how GPT decides which words to focus on!<br />
                  <strong>Search engines</strong>: relevance = cosine_similarity(query_embedding, document_embedding)<br />
                  <strong>Recommendations</strong>: score = dot_product(user_vector, item_vector)
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Matrix Multiplication — Transforming Data</h3>
              <p className="desc">
                Matrix multiplication is how neural networks transform data from one representation to another.
                Each layer multiplies the input by a weight matrix to get new features.
              </p>

              <div className="math-formula">
                C[i,j] = Σₖ A[i,k] × B[k,j]
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  Each row of the output is a "new description" of the input, created by taking
                  weighted combinations of the original features. The weights are learned during training!
                  Matrix multiply is just doing many dot products at once — each output element
                  is a dot product between a row of A and a column of B.
                </p>
              </div>

              <CodeBlock
                code={`# In a neural network, matrix multiply IS the forward pass
# x = input features, W = learned weights

import torch

# 5 samples, each with 3 features (e.g., age, income, credit_score)
x = torch.randn(5, 3)

# Weight matrix: transforms 3 features → 4 new features
W = torch.randn(3, 4)  # Neural net learns these values!

# This IS what nn.Linear does (plus a bias):
output = x @ W  # [5, 3] @ [3, 4] = [5, 4]
# Now we have 5 samples, each with 4 NEW learned features
print(f"Input: {x.shape} → Output: {output.shape}")

# Shape rule: [m, n] @ [n, p] = [m, p]
# The inner dimensions (n) must match and "cancel out"`}
                output={`Input: torch.Size([5, 3]) → Output: torch.Size([5, 4])`}
                filename="matmul_intuition.py"
              />

              <div className="real-world-box">
                <div className="label">🌍 Real-World Example</div>
                <p>
                  Imagine you have student data: [hours_studied, sleep_hours, attendance_rate].
                  Matrix multiply with learned weights creates new features like "overall_preparedness"
                  and "health_score" — combinations the model discovers are useful for predicting grades.
                  That's literally what the first layer of a neural net does!
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Transpose — Flipping Rows and Columns</h3>

              <div className="math-formula">
                Aᵀ[i,j] = A[j,i]
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  Transposing swaps rows and columns — like rotating a spreadsheet 90°.
                  A [3×4] matrix becomes [4×3]. This is used constantly to make dimensions
                  align for matrix multiplication.
                </p>
              </div>

              <div className="real-world-box">
                <div className="label">🌍 Where Transpose Shows Up</div>
                <p>
                  <strong>Attention mechanism</strong>: scores = Q @ Kᵀ (queries times transposed keys)<br />
                  <strong>Computing gradients</strong>: if forward is y = Wx, gradient is Wᵀ × upstream_gradient<br />
                  <strong>Convolution</strong>: transposed convolution (deconvolution) for upsampling in image generation
                </p>
              </div>
            </div>
          </div>

          <Quiz
            question="In a neural net layer with 100 input features and 50 output features, how many learnable parameters does the weight matrix have (ignoring bias)?"
            options={[
              "100 (one per input feature)",
              "150 (100 + 50)",
              "5,000 (100 × 50)",
              "50 (one per output feature)",
            ]}
            correctIndex={2}
            explanation="The weight matrix has shape [100, 50] — connecting every input to every output. That's 100 × 50 = 5,000 parameters. Adding bias (50 extra) gives 5,050 total. This is exactly what nn.Linear(100, 50) creates."
            accentColor={accentColor}
          />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════ */}
      {/* CALCULUS & GRADIENTS */}
      {/* ═══════════════════════════════════════════════════ */}
      {activeTopic === 'calculus' && (
        <div>
          <div className="section">
            <h2 className="section-title">
              <span className="dot" style={{ background: accentColor }} />
              Derivatives — The Rate of Change
            </h2>

            <div className="concept-card">
              <h3>What's a Derivative? (Slope of a Curve)</h3>

              <div className="math-formula">
                f'(x) = lim(h→0) [f(x+h) - f(x)] / h
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition — No Calculus Needed!</div>
                <p>
                  Forget the formal definition. A derivative just answers: <strong>"If I wiggle the input a tiny bit,
                  how much does the output change?"</strong><br /><br />

                  <strong>Temperature example:</strong> If the temperature is rising at 2°/hour, the derivative of
                  temperature with respect to time is 2. If it's dropping at 3°/hour, the derivative is -3.<br /><br />

                  <strong>For ML:</strong> If increasing a weight by 0.001 increases the loss by 0.005,
                  the derivative (gradient) is 5. That tells us this weight has a big impact on the loss,
                  and we should decrease it (since we want less loss, not more).
                </p>
              </div>

              <div className="real-world-box">
                <div className="label">🌍 Key Derivatives You'll See</div>
                <p>
                  <strong>f(x) = x²</strong> → f'(x) = 2x (gradient gets bigger as x gets bigger)<br />
                  <strong>f(x) = eˣ</strong> → f'(x) = eˣ (same! that's why e is special)<br />
                  <strong>ReLU: f(x) = max(0,x)</strong> → f'(x) = 0 if x&lt;0, 1 if x&gt;0 (simple!)<br />
                  <strong>Sigmoid: f(x) = σ(x)</strong> → f'(x) = σ(x)(1-σ(x)) (max at x=0, fades at extremes)
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>The Chain Rule — How Gradients Flow Through Networks</h3>

              <div className="math-formula">
                dL/dw = (dL/dy) × (dy/dx) × (dx/dw)
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  The chain rule is just <strong>multiplication of rates</strong>. Think about unit conversions:<br /><br />

                  "I drive 60 miles/hour and use 1 gallon/30 miles. How many gallons/hour?"<br />
                  60 miles/hour × 1 gallon/30 miles = <strong>2 gallons/hour</strong><br /><br />

                  Same idea in neural nets: if layer 1 amplifies change by 3x, and layer 2 amplifies by 2x,
                  the total effect is 6x. <strong>Backpropagation IS the chain rule applied layer by layer.</strong>
                </p>
              </div>

              <CodeBlock
                code={`# The chain rule in action — PyTorch does this automatically!
import torch

x = torch.tensor(2.0, requires_grad=True)

# Forward pass through 3 "layers":
a = x * 3        # Layer 1: multiply by 3  (da/dx = 3)
b = a + 1         # Layer 2: add 1          (db/da = 1)
c = b ** 2        # Layer 3: square         (dc/db = 2b = 2*7 = 14)

c.backward()

# Chain rule: dc/dx = dc/db × db/da × da/dx = 14 × 1 × 3 = 42
print(f"x = {x.item()}")
print(f"c = {c.item()}")
print(f"dc/dx = {x.grad.item()}")  # 42!

# This is EXACTLY what happens in backpropagation:
# Each layer passes its local gradient back, multiplied by the upstream gradient`}
                output={`x = 2.0
c = 49.0
dc/dx = 42.0`}
                filename="chain_rule.py"
              />
            </div>

            <div className="concept-card">
              <h3>Partial Derivatives — Multiple Inputs</h3>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  A partial derivative answers: <strong>"If I change JUST THIS ONE input and freeze everything
                  else, how does the output change?"</strong><br /><br />

                  <strong>Baking example:</strong> A cake depends on flour, sugar, and eggs. The partial derivative
                  with respect to sugar tells you: "If I add more sugar (keeping flour and eggs fixed),
                  how much sweeter does the cake get?" Neural networks have thousands of parameters,
                  and we need the partial derivative for EACH one — that's the gradient vector.
                </p>
              </div>

              <div className="math-formula">
                ∇L = [∂L/∂w₁, ∂L/∂w₂, ..., ∂L/∂wₙ]  (the gradient vector)
              </div>
            </div>
          </div>

          <Quiz
            question="During backpropagation, the gradient for a weight deep in the network is tiny (near zero), but the loss is still high. What's likely happening?"
            options={[
              "The model has converged to the optimal solution",
              "Vanishing gradients — the signal shrinks as it passes through many layers",
              "The learning rate is too high",
              "The batch size is too large",
            ]}
            correctIndex={1}
            explanation="This is the vanishing gradient problem. When gradients pass through many layers via the chain rule, they get multiplied by small numbers (like sigmoid derivatives which max at 0.25) and shrink exponentially. Solutions: use ReLU (derivative is 0 or 1), skip connections (ResNet), or normalization layers."
            accentColor={accentColor}
          />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════ */}
      {/* PROBABILITY & STATISTICS */}
      {/* ═══════════════════════════════════════════════════ */}
      {activeTopic === 'probability' && (
        <div>
          <div className="section">
            <h2 className="section-title">
              <span className="dot" style={{ background: accentColor }} />
              Probability for ML
            </h2>

            <div className="concept-card">
              <h3>Probability Distributions You Need to Know</h3>

              <table className="comparison-table">
                <thead>
                  <tr>
                    <th style={{ color: accentColor }}>Distribution</th>
                    <th>Shape</th>
                    <th>Used In</th>
                    <th>Real-World Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong style={{ color: '#FF6B6B' }}>Normal (Gaussian)</strong></td>
                    <td>Bell curve</td>
                    <td>Weight init, noise, VAEs</td>
                    <td>Human heights cluster around average</td>
                  </tr>
                  <tr>
                    <td><strong style={{ color: '#4DABF7' }}>Uniform</strong></td>
                    <td>Flat line</td>
                    <td>Random sampling, dropout</td>
                    <td>Rolling a fair die — equal chance</td>
                  </tr>
                  <tr>
                    <td><strong style={{ color: '#69DB7C' }}>Bernoulli</strong></td>
                    <td>Two outcomes</td>
                    <td>Binary classification, dropout</td>
                    <td>Coin flip — heads or tails</td>
                  </tr>
                  <tr>
                    <td><strong style={{ color: '#FFA94D' }}>Categorical</strong></td>
                    <td>N outcomes</td>
                    <td>Classification output</td>
                    <td>Rolling a loaded die — different probabilities</td>
                  </tr>
                </tbody>
              </table>

              <CodeBlock
                code={`import torch

# Normal distribution — used for weight initialization
# torch.randn generates from N(0, 1) — mean=0, std=1
weights = torch.randn(100)
print(f"Mean: {weights.mean():.4f}, Std: {weights.std():.4f}")
# Most values between -2 and 2 (68% between -1 and 1)

# Why normal distribution for weights?
# - Centered at 0: no directional bias
# - Most weights are small: prevents exploding activations
# - Some are larger: allows the network to express strong connections

# Softmax converts raw scores to a probability distribution
logits = torch.tensor([2.0, 1.0, 0.1])
probs = torch.softmax(logits, dim=0)
print(f"Logits: {logits.tolist()}")
print(f"Probabilities: {[f'{p:.3f}' for p in probs.tolist()]}")
print(f"Sum: {probs.sum():.1f}")  # Always sums to 1!`}
                output={`Mean: 0.0142, Std: 1.0089
Logits: [2.0, 1.0, 0.1]
Probabilities: ['0.659', '0.242', '0.099']
Sum: 1.0`}
                filename="probability.py"
              />
            </div>

            <div className="concept-card">
              <h3>Mean, Variance, and Standard Deviation</h3>

              <div className="math-formula">
                Mean: μ = (1/n) × Σxᵢ  |  Variance: σ² = (1/n) × Σ(xᵢ - μ)²  |  Std: σ = √σ²
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  <strong>Mean</strong> = the center. Where's the "middle" of the data?<br />
                  <strong>Variance</strong> = the spread. How far is data from the center, on average?<br />
                  <strong>Std deviation</strong> = variance in the original units (easier to interpret).<br /><br />
                  <strong>Example:</strong> Two classes have average test score 75. Class A scores: [74, 75, 76].
                  Class B scores: [50, 75, 100]. Same mean, but B has way higher variance (more spread out).
                </p>
              </div>

              <div className="real-world-box">
                <div className="label">🌍 Where This Shows Up in ML</div>
                <p>
                  <strong>BatchNorm</strong> computes mean and std of each batch, then normalizes: x_norm = (x - mean) / std<br />
                  <strong>Feature scaling</strong>: inputs with wildly different scales (age: 25, salary: 80000) need normalization<br />
                  <strong>Training stability</strong>: if activations have mean≠0 or std≫1, training becomes unstable
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Bayes' Theorem — Updating Beliefs</h3>

              <div className="math-formula">
                P(A|B) = P(B|A) × P(A) / P(B)
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition — The Email Spam Example</div>
                <p>
                  You want to know: <strong>What's the probability this email is spam, given it contains "FREE MONEY"?</strong><br /><br />

                  You know:<br />
                  • P(spam) = 0.3 — 30% of all emails are spam (prior belief)<br />
                  • P("FREE MONEY" | spam) = 0.8 — 80% of spam contains this phrase<br />
                  • P("FREE MONEY" | not spam) = 0.01 — only 1% of legit emails have it<br /><br />

                  Bayes says: P(spam | "FREE MONEY") = (0.8 × 0.3) / (0.8×0.3 + 0.01×0.7) = <strong>0.972</strong><br />
                  97.2% chance it's spam! Your prior (30%) got updated by the evidence.
                </p>
              </div>

              <div className="real-world-box">
                <div className="label">🌍 Bayes in ML</div>
                <p>
                  <strong>Naive Bayes classifiers</strong> use this directly for spam filtering, text classification.<br />
                  <strong>Bayesian neural networks</strong> treat weights as probability distributions, not fixed values — gives uncertainty estimates.<br />
                  <strong>The whole idea of training</strong> is Bayesian: start with a prior (random weights), observe data (evidence), update to posterior (trained weights).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════ */}
      {/* OPTIMIZATION */}
      {/* ═══════════════════════════════════════════════════ */}
      {activeTopic === 'optimization' && (
        <div>
          <div className="section">
            <h2 className="section-title">
              <span className="dot" style={{ background: accentColor }} />
              Optimization — How Models Learn
            </h2>

            <div className="concept-card">
              <h3>Gradient Descent — Walking Downhill</h3>

              <div className="math-formula">
                w_new = w_old - learning_rate × gradient
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition — The Mountain Analogy</div>
                <p>
                  You're on a mountain in thick fog (you can't see the valley). You want to reach the lowest point.<br /><br />

                  <strong>Step 1:</strong> Feel the slope under your feet (compute gradient)<br />
                  <strong>Step 2:</strong> Take a step downhill (update weights)<br />
                  <strong>Step 3:</strong> Repeat<br /><br />

                  <strong>Learning rate</strong> = how big each step is.<br />
                  • Too big → you jump over the valley and end up on the other side<br />
                  • Too small → you'll get there... in a million years<br />
                  • Just right → you efficiently descend to the minimum
                </p>
              </div>

              <CodeBlock
                code={`# Gradient descent in pure Python — demystified!
import torch

# Our "model": predict y = wx + b
# Our "data": y = 3x + 7 (we want the model to learn w=3, b=7)
torch.manual_seed(42)
X = torch.randn(100) * 10
y_true = 3 * X + 7 + torch.randn(100)  # Some noise

# Initialize random parameters
w = torch.tensor(0.0, requires_grad=True)
b = torch.tensor(0.0, requires_grad=True)
lr = 0.001  # Learning rate

for step in range(1000):
    # Forward: predict
    y_pred = w * X + b

    # Loss: how wrong are we?
    loss = ((y_pred - y_true) ** 2).mean()  # MSE

    # Backward: compute gradients
    loss.backward()

    # Update: step in the direction that reduces loss
    with torch.no_grad():
        w -= lr * w.grad  # w_new = w_old - lr * gradient
        b -= lr * b.grad

    # Zero gradients for next step
    w.grad.zero_()
    b.grad.zero_()

    if step % 200 == 0:
        print(f"Step {step}: w={w.item():.3f}, b={b.item():.3f}, loss={loss.item():.3f}")

print(f"\\nLearned: y = {w.item():.2f}x + {b.item():.2f}")
print(f"Actual:  y = 3.00x + 7.00")`}
                output={`Step 0: w=0.586, b=0.014, loss=1521.234
Step 200: w=2.841, b=5.432, loss=3.421
Step 400: w=2.967, b=6.712, loss=1.287
Step 600: w=2.994, b=6.932, loss=1.024
Step 800: w=2.999, b=6.982, loss=1.008

Learned: y = 3.00x + 6.99
Actual:  y = 3.00x + 7.00`}
                filename="gradient_descent.py"
              />
            </div>

            <div className="concept-card">
              <h3>Local Minima and Saddle Points</h3>

              <div className="math-intuition">
                <div className="label">💡 Why This Matters</div>
                <p>
                  The loss "landscape" isn't a simple bowl — it's more like a mountain range with many valleys,
                  ridges, and flat plains.<br /><br />

                  <strong>Local minimum:</strong> A valley that's not the deepest. The model is "stuck" thinking it found the best spot, but there's a better one elsewhere. Like finding a puddle and thinking it's the ocean.<br /><br />

                  <strong>Saddle point:</strong> A point that's a minimum in one direction but a maximum in another (like a horse saddle). Common in high dimensions. Gradients are near zero, so the model barely moves.<br /><br />

                  <strong>Good news:</strong> In practice, with millions of parameters, true local minima are rare. Most "valleys" lead to similar performance. Momentum and adaptive learning rates (Adam) help escape saddle points.
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Regularization — Preventing Memorization</h3>

              <div className="math-formula">
                Total Loss = Data Loss + λ × Σ(w²)  (L2 regularization / weight decay)
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  Without regularization, a model can memorize training data perfectly (including noise)
                  but fail on new data. That's <strong>overfitting</strong>.<br /><br />

                  <strong>L2 regularization</strong> (weight decay) adds a penalty for large weights. It's like telling the model:
                  "You can use big weights, but it'll cost you." This forces simpler models that generalize better.<br /><br />

                  <strong>Analogy:</strong> It's like a student who memorizes every question from the practice exam
                  vs. one who understands the concepts. The memorizer fails on new questions. Regularization
                  forces "understanding" over "memorizing."
                </p>
              </div>
            </div>
          </div>

          <Quiz
            question="Your model has 99.8% training accuracy but only 62% test accuracy. What's happening and what's the first thing to try?"
            options={[
              "Underfitting — add more layers and parameters",
              "Overfitting — add regularization (dropout, weight decay, data augmentation)",
              "The test set is too hard — get easier test examples",
              "The learning rate is wrong — increase it",
            ]}
            correctIndex={1}
            explanation="This is textbook overfitting. The model memorized the training data (99.8%!) but can't generalize (62% test). The gap between train and test performance is the key signal. Try: dropout, weight decay, data augmentation, reducing model size, early stopping, or getting more training data."
            accentColor={accentColor}
          />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════ */}
      {/* INFORMATION THEORY */}
      {/* ═══════════════════════════════════════════════════ */}
      {activeTopic === 'information' && (
        <div>
          <div className="section">
            <h2 className="section-title">
              <span className="dot" style={{ background: accentColor }} />
              Information Theory — Why Cross-Entropy Works
            </h2>

            <div className="concept-card">
              <h3>Entropy — Measuring Surprise</h3>

              <div className="math-formula">
                H(p) = -Σ p(x) × log₂(p(x))
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  Entropy measures <strong>surprise</strong> or <strong>uncertainty</strong>.<br /><br />

                  <strong>Low entropy:</strong> You know what's going to happen. A coin that always lands heads: boring, no surprise, entropy ≈ 0.<br />
                  <strong>High entropy:</strong> You have no idea what's coming. A fair die: maximum uncertainty, entropy = log₂(6) ≈ 2.58.<br /><br />

                  <strong>Weather analogy:</strong> In a desert (always sunny), the weather forecast has low entropy.
                  In England (could be anything), it has high entropy. Low entropy = predictable = easy to compress.
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>Cross-Entropy — Measuring How Wrong Your Predictions Are</h3>

              <div className="math-formula">
                H(p, q) = -Σ p(x) × log(q(x))
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition — The Weather Forecaster</div>
                <p>
                  Imagine you're a weather forecaster. <strong>p</strong> is the actual weather distribution.
                  <strong>q</strong> is YOUR predictions.<br /><br />

                  If it rains 80% of the time and you predict 80% → low cross-entropy (you're well-calibrated).<br />
                  If it rains 80% and you predict 20% → high cross-entropy (you're way off!).<br /><br />

                  <strong>Cross-entropy measures how far your predicted distribution is from the true one.</strong>
                  A perfect model has cross-entropy equal to the entropy of the data (you can't do better than the inherent uncertainty).
                </p>
              </div>

              <CodeBlock
                code={`import torch
import torch.nn.functional as F

# True labels: sample is class 2 (out of 3 classes)
true_label = torch.tensor([2])

# Good prediction: high confidence in class 2
good_logits = torch.tensor([[0.1, 0.2, 3.5]])
good_loss = F.cross_entropy(good_logits, true_label)

# Bad prediction: high confidence in WRONG class
bad_logits = torch.tensor([[3.5, 0.2, 0.1]])
bad_loss = F.cross_entropy(bad_logits, true_label)

# Uncertain prediction: spread out
unsure_logits = torch.tensor([[1.0, 1.0, 1.2]])
unsure_loss = F.cross_entropy(unsure_logits, true_label)

print(f"Good prediction loss:   {good_loss.item():.4f}")
print(f"Uncertain pred loss:    {unsure_loss.item():.4f}")
print(f"Wrong prediction loss:  {bad_loss.item():.4f}")
# Lower loss = better prediction!`}
                output={`Good prediction loss:   0.0657
Uncertain pred loss:    1.0630
Wrong prediction loss:  3.4657`}
                filename="cross_entropy_explained.py"
              />

              <div className="real-world-box">
                <div className="label">🌍 Why Cross-Entropy is THE Classification Loss</div>
                <p>
                  Cross-entropy penalizes <strong>confident wrong predictions</strong> much more than uncertain ones.
                  If the model says "I'm 99% sure this is a cat" and it's actually a dog, the loss is HUGE.
                  This forces the model to be honest about what it doesn't know. It's also the theoretically
                  optimal loss for classification — proven by information theory.
                </p>
              </div>
            </div>

            <div className="concept-card">
              <h3>KL Divergence — Distance Between Distributions</h3>

              <div className="math-formula">
                KL(p || q) = Σ p(x) × log(p(x) / q(x)) = H(p, q) - H(p)
              </div>

              <div className="math-intuition">
                <div className="label">💡 Intuition</div>
                <p>
                  KL divergence = cross-entropy minus entropy. It measures the "extra surprise"
                  from using distribution q instead of the true distribution p.<br /><br />

                  If KL = 0, your approximation is perfect.<br />
                  As KL grows, your approximation is worse.<br /><br />

                  <strong>Used in:</strong> Variational Autoencoders (VAEs) use KL divergence to keep
                  the learned latent space close to a normal distribution. Knowledge distillation
                  uses it to match a small student model's outputs to a large teacher model.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
