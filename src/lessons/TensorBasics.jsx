import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'
import InteractiveTensor from '../components/InteractiveTensor'

export default function TensorBasics({ accentColor, onComplete }) {
  const [showAnalogy, setShowAnalogy] = useState(false)

  return (
    <div>
      <p className="lesson-intro">
        <strong>Tensors</strong> are the fundamental data structure in PyTorch — think of them as supercharged arrays that can run on GPUs and automatically compute gradients. Every piece of data in deep learning (images, text, audio) gets converted to tensors before your model touches it.
      </p>

      {/* SECTION: What is a Tensor? */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          What Exactly Is a Tensor?
        </h2>

        <div className="concept-card">
          <h3>The Simple Explanation</h3>
          <p>A tensor is just a container for numbers arranged in a grid. That's it.</p>
          <ul style={{ marginTop: 12, marginLeft: 20, color: 'var(--text-secondary)', lineHeight: 2 }}>
            <li><strong style={{ color: '#FF6B6B' }}>Scalar</strong> — a single number: <code>42</code> (0 dimensions)</li>
            <li><strong style={{ color: '#FFA94D' }}>Vector</strong> — a list of numbers: <code>[1, 2, 3]</code> (1 dimension)</li>
            <li><strong style={{ color: '#FFD43B' }}>Matrix</strong> — a grid of numbers: <code>[[1,2],[3,4]]</code> (2 dimensions)</li>
            <li><strong style={{ color: '#69DB7C' }}>3D Tensor</strong> — a cube of numbers (3 dimensions)</li>
            <li><strong style={{ color: '#4DABF7' }}>nD Tensor</strong> — keeps going as needed</li>
          </ul>

          <button
            onClick={() => setShowAnalogy(!showAnalogy)}
            style={{
              marginTop: 16,
              background: accentColor + '22',
              border: `1px solid ${accentColor}44`,
              color: accentColor,
              padding: '8px 16px',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            {showAnalogy ? 'Hide' : 'Show'} Real-World Analogy 🌍
          </button>

          {showAnalogy && (
            <div className="real-world-box" style={{ marginTop: 16 }}>
              <div className="label">🌍 Real-World Analogy</div>
              <p>
                Think of a <strong>spreadsheet</strong>. A single cell is a scalar. A row is a vector.
                The whole sheet is a matrix (2D tensor). Now imagine a <strong>workbook with multiple sheets</strong> —
                that's a 3D tensor! A color image is a 3D tensor: height × width × 3 color channels (RGB).
                A batch of 32 color images? That's a 4D tensor: 32 × height × width × 3.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECTION: Creating Tensors */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Creating Tensors — Every Way You Need
        </h2>

        <div className="concept-card">
          <h3>From Python Lists</h3>
          <p className="desc">The most intuitive way — convert existing Python data to a tensor.</p>
          <CodeBlock
            code={`import torch

# From a Python list — creates a 1D tensor (vector)
x = torch.tensor([1, 2, 3, 4, 5])
print(x)
print(f"Shape: {x.shape}, Dtype: {x.dtype}")

# From a nested list — creates a 2D tensor (matrix)
matrix = torch.tensor([[1, 2, 3],
                        [4, 5, 6]])
print(matrix)
print(f"Shape: {matrix.shape}")  # 2 rows, 3 columns`}
            output={`tensor([1, 2, 3, 4, 5])
Shape: torch.Size([5]), Dtype: torch.int64

tensor([[1, 2, 3],
        [4, 5, 6]])
Shape: torch.Size([2, 3])`}
            filename="creating_tensors.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 Real-World Example</div>
            <p>
              You'd use <code>torch.tensor()</code> when you have preprocessed data already — like converting
              a list of stock prices <code>[142.5, 143.1, 141.8]</code> into a tensor for your model to process.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Factory Functions — zeros, ones, randn, arange</h3>
          <p className="desc">PyTorch gives you shortcuts for common patterns. Here's when to use each:</p>
          <CodeBlock
            code={`# torch.zeros — creates a tensor filled with 0s
# USE WHEN: Initializing an empty container, creating masks, padding
zeros = torch.zeros(3, 4)  # 3×4 matrix of zeros
print("zeros:", zeros.shape)

# torch.ones — creates a tensor filled with 1s
# USE WHEN: Creating masks, bias initialization, counters
ones = torch.ones(2, 3)
print("ones:", ones.shape)

# torch.randn — random numbers from normal distribution (mean=0, std=1)
# USE WHEN: Initializing neural network weights, generating noise
# This is THE most important one for deep learning!
random = torch.randn(3, 3)
print("randn:\\n", random)

# torch.rand — random numbers uniformly between 0 and 1
# USE WHEN: Dropout masks, random sampling, probability thresholds
uniform = torch.rand(2, 2)
print("rand:\\n", uniform)

# torch.arange — evenly spaced values (like Python's range)
# USE WHEN: Creating indices, positional encodings, time steps
sequence = torch.arange(0, 10, 2)  # start=0, end=10, step=2
print("arange:", sequence)

# torch.linspace — evenly spaced values between start and end
# USE WHEN: Creating smooth curves, interpolation, plotting
smooth = torch.linspace(0, 1, 5)  # 5 values from 0 to 1
print("linspace:", smooth)`}
            output={`zeros: torch.Size([3, 4])
ones: torch.Size([2, 3])
randn:
 tensor([[ 0.4124, -1.2031,  0.8932],
        [-0.5521,  1.1420, -0.3318],
        [ 0.7215, -0.0892,  0.4531]])
rand:
 tensor([[0.3421, 0.8912],
        [0.1245, 0.6789]])
arange: tensor([0, 2, 4, 6, 8])
linspace: tensor([0.0000, 0.2500, 0.5000, 0.7500, 1.0000])`}
            filename="factory_functions.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ randn vs rand — When to use which?</div>
            <p>
              <strong>torch.randn()</strong> — Normal distribution (bell curve, can be negative). Use for <strong>weight initialization</strong> because neural nets learn best when weights start small and centered around zero.<br /><br />
              <strong>torch.rand()</strong> — Uniform between 0 and 1 (always positive). Use for <strong>probability-based decisions</strong> like "should I drop this neuron?" (dropout) or "should I apply this augmentation?"
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Special Creation — Like Existing Tensors</h3>
          <CodeBlock
            code={`# Create tensors with same shape as another tensor
x = torch.randn(3, 4)

# zeros_like — same shape, filled with zeros
empty_like_x = torch.zeros_like(x)
print(f"Same shape as x: {empty_like_x.shape}")

# randn_like — same shape, random values
noisy_like_x = torch.randn_like(x)

# full — fill with a specific value
sevens = torch.full((2, 3), fill_value=7.0)
print("Full of 7s:\\n", sevens)

# eye — identity matrix (1s on diagonal, 0s elsewhere)
# USE WHEN: Linear algebra, initializing transformations
identity = torch.eye(3)
print("Identity:\\n", identity)`}
            output={`Same shape as x: torch.Size([3, 4])
Full of 7s:
 tensor([[7., 7., 7.],
        [7., 7., 7.]])
Identity:
 tensor([[1., 0., 0.],
        [0., 1., 0.],
        [0., 0., 1.]])`}
            filename="special_creation.py"
          />

          <div className="why-box">
            <div className="label">🤔 Why use zeros_like instead of just zeros?</div>
            <p>
              <code>zeros_like(x)</code> automatically matches the shape, dtype, AND device (CPU/GPU) of x.
              If x is on GPU, <code>zeros_like(x)</code> creates a GPU tensor too.
              With plain <code>zeros(3,4)</code>, you'd need to manually add <code>.to(x.device)</code>.
              It's less error-prone and more readable!
            </p>
          </div>
        </div>
      </div>

      {/* INTERACTIVE TENSOR BUILDER */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Try It Yourself!
        </h2>
        <InteractiveTensor accentColor={accentColor} />
      </div>

      {/* SECTION: Data Types */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Tensor Data Types (dtype)
        </h2>

        <div className="concept-card">
          <h3>Why Data Types Matter</h3>
          <p className="desc">
            Choosing the right dtype affects <strong>memory usage</strong>, <strong>speed</strong>, and <strong>precision</strong>.
            Using float16 instead of float32 literally halves your GPU memory usage!
          </p>

          <table className="comparison-table">
            <thead>
              <tr>
                <th style={{ color: accentColor }}>Type</th>
                <th>PyTorch Name</th>
                <th>Memory</th>
                <th>When to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Float32</strong></td>
                <td><code>torch.float32</code></td>
                <td>4 bytes</td>
                <td>Default for training. Your go-to dtype.</td>
              </tr>
              <tr>
                <td><strong>Float16</strong></td>
                <td><code>torch.float16</code></td>
                <td>2 bytes</td>
                <td>Mixed precision training. Saves memory.</td>
              </tr>
              <tr>
                <td><strong>Float64</strong></td>
                <td><code>torch.float64</code></td>
                <td>8 bytes</td>
                <td>Scientific computing. Rarely needed in DL.</td>
              </tr>
              <tr>
                <td><strong>Int64</strong></td>
                <td><code>torch.int64</code></td>
                <td>8 bytes</td>
                <td>Labels, indices, class IDs.</td>
              </tr>
              <tr>
                <td><strong>Bool</strong></td>
                <td><code>torch.bool</code></td>
                <td>1 byte</td>
                <td>Masks, conditions, filtering.</td>
              </tr>
            </tbody>
          </table>

          <CodeBlock
            code={`# Specify dtype at creation
x = torch.tensor([1.0, 2.0, 3.0], dtype=torch.float16)
print(f"dtype: {x.dtype}, size in memory: ~{x.element_size() * x.nelement()} bytes")

# Convert dtype
y = x.to(torch.float32)  # or x.float()
z = x.to(torch.int64)    # or x.long()

# Check dtype
print(f"Is float? {x.is_floating_point()}")`}
            output={`dtype: torch.float16, size in memory: ~6 bytes
Is float? True`}
            filename="dtypes.py"
          />
        </div>
      </div>

      {/* SECTION: CPU vs GPU */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          CPU vs GPU — Moving Tensors Around
        </h2>

        <div className="concept-card">
          <h3>Why GPU Matters</h3>
          <p className="desc">
            GPUs can do thousands of math operations in parallel. A matrix multiplication
            that takes 10 seconds on CPU might take 0.01 seconds on GPU. That's 1000x faster!
          </p>

          <CodeBlock
            code={`# Check if GPU is available
print(f"CUDA available: {torch.cuda.is_available()}")

# Create a tensor on CPU (default)
x_cpu = torch.randn(1000, 1000)

# Move to GPU
if torch.cuda.is_available():
    x_gpu = x_cpu.to('cuda')       # Method 1
    x_gpu = x_cpu.cuda()           # Method 2
    x_gpu = torch.randn(1000, 1000, device='cuda')  # Create directly on GPU

    # Move back to CPU (needed for numpy conversion, plotting, etc.)
    x_back = x_gpu.cpu()
    x_back = x_gpu.to('cpu')

# For Apple Silicon Macs:
if torch.backends.mps.is_available():
    x_mps = x_cpu.to('mps')

# Pro tip: Write device-agnostic code!
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
x = torch.randn(100, 100, device=device)  # Works on any machine`}
            output={`CUDA available: True`}
            filename="cpu_vs_gpu.py"
          />

          <div className="callout warning">
            <span className="callout-icon">⚠️</span>
            <div className="callout-content">
              <h4>Common Gotcha</h4>
              <p>
                You CANNOT mix CPU and GPU tensors in operations!
                <code> cpu_tensor + gpu_tensor</code> will crash.
                Always make sure tensors are on the same device before combining them.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* QUIZ */}
      <Quiz
        question="You have a model running on GPU and receive new input data as a Python list. What's the most efficient way to create a tensor for the model?"
        options={[
          "torch.tensor(data).cuda()",
          "torch.tensor(data, device='cuda')",
          "torch.tensor(data).to('cpu').to('cuda')",
          "torch.cuda.FloatTensor(data)",
        ]}
        correctIndex={1}
        explanation="torch.tensor(data, device='cuda') creates the tensor directly on GPU in one step. Option A works but creates on CPU first then copies. Option C is wasteful (double move). Option D is the old API style — avoid it."
        accentColor={accentColor}
      />

      <Quiz
        question="What's the shape of torch.randn(2, 3, 4)?"
        options={[
          "A 2D tensor with 24 elements",
          "A 3D tensor: 2 matrices, each 3×4",
          "A 3D tensor: 3 matrices, each 2×4",
          "A 1D tensor with [2, 3, 4]",
        ]}
        correctIndex={1}
        explanation="torch.randn(2, 3, 4) creates a 3D tensor with shape [2, 3, 4] — that's 2 matrices, each with 3 rows and 4 columns. Total elements = 2×3×4 = 24. Think of it like 2 spreadsheets, each with 3 rows and 4 columns."
        accentColor={accentColor}
      />

      <button
        className="complete-btn"
        style={{ background: accentColor }}
        onClick={onComplete}
      >
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
