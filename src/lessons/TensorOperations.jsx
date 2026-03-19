import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function TensorOperations({ accentColor, onComplete }) {
  const [activeTab, setActiveTab] = useState('arithmetic')

  const tabs = [
    { id: 'arithmetic', label: 'Arithmetic' },
    { id: 'indexing', label: 'Indexing & Slicing' },
    { id: 'reshape', label: 'Reshaping' },
    { id: 'reduction', label: 'Reductions' },
    { id: 'broadcasting', label: 'Broadcasting' },
  ]

  return (
    <div>
      <p className="lesson-intro">
        Tensor operations are the verbs of PyTorch — they're how you transform, combine, and extract information from data. Master these and you can manipulate any data into any shape your model needs.
      </p>

      <div className="tab-bar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            style={activeTab === tab.id ? { background: accentColor } : {}}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ARITHMETIC */}
      {activeTab === 'arithmetic' && (
        <div className="section">
          <div className="concept-card">
            <h3>Element-wise Operations</h3>
            <p className="desc">These operate on each element independently — like applying a function to every cell in a spreadsheet.</p>
            <CodeBlock
              code={`import torch

a = torch.tensor([1.0, 2.0, 3.0])
b = torch.tensor([4.0, 5.0, 6.0])

# Basic arithmetic — all element-wise
print("Add:     ", a + b)       # or torch.add(a, b)
print("Subtract:", a - b)       # or torch.sub(a, b)
print("Multiply:", a * b)       # or torch.mul(a, b)  ← NOT matrix multiply!
print("Divide:  ", a / b)       # or torch.div(a, b)
print("Power:   ", a ** 2)      # or torch.pow(a, 2)

# Common math functions
print("Sqrt:    ", torch.sqrt(a))
print("Abs:     ", torch.abs(torch.tensor([-3.0, -1.0, 2.0])))
print("Exp:     ", torch.exp(a))    # e^x — used in softmax
print("Log:     ", torch.log(a))    # natural log — used in cross-entropy`}
              output={`Add:      tensor([5., 7., 9.])
Subtract: tensor([-3., -3., -3.])
Multiply: tensor([ 4., 10., 18.])
Divide:   tensor([0.2500, 0.4000, 0.5000])
Power:    tensor([1., 4., 9.])
Sqrt:     tensor([1.0000, 1.4142, 1.7321])
Abs:      tensor([3., 1., 2.])
Exp:      tensor([ 2.7183,  7.3891, 20.0855])
Log:      tensor([0.0000, 0.6931, 1.0986])`}
              filename="arithmetic.py"
            />

            <div className="vs-box">
              <div className="label">⚖️ * (mul) vs @ (matmul) — CRITICAL DIFFERENCE</div>
              <p>
                <strong><code>a * b</code></strong> (element-wise multiply): Multiplies matching elements. Tensors must be same shape (or broadcastable). Result is same shape.<br /><br />
                <strong><code>a @ b</code></strong> (matrix multiply): Linear algebra matrix multiplication. Inner dimensions must match. <code>[3,4] @ [4,5] → [3,5]</code>. This is what neural network layers actually do!<br /><br />
                <strong>Real-world:</strong> When you see <code>y = Wx + b</code> in a neural net, the <code>Wx</code> is matrix multiply (<code>@</code>), and <code>+ b</code> is element-wise addition with broadcasting.
              </p>
            </div>
          </div>

          <div className="concept-card">
            <h3>Matrix Multiplication — The Heart of Neural Networks</h3>
            <CodeBlock
              code={`# Matrix multiplication — THE most important operation in deep learning
A = torch.randn(2, 3)  # 2×3 matrix
B = torch.randn(3, 4)  # 3×4 matrix

# Three equivalent ways:
C = A @ B               # Preferred — clean and readable
C = torch.matmul(A, B)  # Explicit function
C = torch.mm(A, B)      # Only for 2D matrices (less flexible)

print(f"A: {A.shape} @ B: {B.shape} = C: {C.shape}")
# [2,3] @ [3,4] = [2,4]  ← inner dimensions (3) must match!

# Batch matrix multiply — for processing multiple samples at once
batch_A = torch.randn(32, 2, 3)  # 32 samples, each 2×3
batch_B = torch.randn(32, 3, 4)  # 32 samples, each 3×4
batch_C = torch.bmm(batch_A, batch_B)  # 32 samples, each 2×4
print(f"Batch: {batch_C.shape}")`}
              output={`A: torch.Size([2, 3]) @ B: torch.Size([3, 4]) = C: torch.Size([2, 4])
Batch: torch.Size([32, 2, 4])`}
              filename="matmul.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 Real-World Example</div>
              <p>
                In a recommendation system, you might have a <strong>user matrix</strong> (1000 users × 64 features)
                and an <strong>item matrix</strong> (64 features × 5000 items). Matrix multiply gives you a
                1000 × 5000 score matrix — each cell tells you how much a user would like an item!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* INDEXING */}
      {activeTab === 'indexing' && (
        <div className="section">
          <div className="concept-card">
            <h3>Indexing & Slicing — Extracting Data</h3>
            <p className="desc">Works just like NumPy! If you know Python list slicing, you already know 80% of this.</p>
            <CodeBlock
              code={`x = torch.tensor([[1, 2, 3, 4],
                    [5, 6, 7, 8],
                    [9, 10, 11, 12]])

# Basic indexing
print(x[0])        # First row:  tensor([1, 2, 3, 4])
print(x[0, 2])     # Row 0, Col 2: tensor(3)
print(x[-1])       # Last row:  tensor([9, 10, 11, 12])

# Slicing [start:stop:step]
print(x[:, 0])     # All rows, first column: tensor([1, 5, 9])
print(x[0:2, :])   # First 2 rows, all columns
print(x[:, 1:3])   # All rows, columns 1-2

# Boolean (mask) indexing — extremely powerful!
mask = x > 5
print(f"Mask:\\n{mask}")
print(f"Values > 5: {x[mask]}")  # Flat tensor of matching values

# Fancy indexing
indices = torch.tensor([0, 2])
print(x[indices])   # Rows 0 and 2`}
              output={`tensor([1, 2, 3, 4])
tensor(3)
tensor([ 9, 10, 11, 12])
tensor([1, 5, 9])
tensor([[1, 2, 3, 4],
        [5, 6, 7, 8]])
tensor([[ 2,  3],
        [ 6,  7],
        [10, 11]])
Mask:
tensor([[False, False, False, False],
        [False,  True,  True,  True],
        [ True,  True,  True,  True]])
Values > 5: tensor([ 6,  7,  8,  9, 10, 11, 12])
tensor([[ 1,  2,  3,  4],
        [ 9, 10, 11, 12]])`}
              filename="indexing.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 Real-World Example</div>
              <p>
                In NLP, you have a vocabulary of 50,000 words mapped to embedding vectors.
                <code>embeddings[token_ids]</code> uses fancy indexing to look up the vectors
                for each word in your sentence — that's literally what <code>nn.Embedding</code> does under the hood!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* RESHAPING */}
      {activeTab === 'reshape' && (
        <div className="section">
          <div className="concept-card">
            <h3>Reshaping — Molding Data Into the Right Shape</h3>
            <p className="desc">
              Neural network layers expect specific input shapes. Reshaping lets you
              reorganize data without changing its values.
            </p>
            <CodeBlock
              code={`x = torch.arange(12)  # [0, 1, 2, ..., 11] — shape: [12]

# reshape — returns a VIEW (no data copy, same memory)
a = x.reshape(3, 4)   # 12 → 3×4
b = x.reshape(2, 2, 3) # 12 → 2×2×3
print(f"Original: {x.shape} → Reshaped: {a.shape}")

# view — EXACTLY like reshape, but REQUIRES contiguous memory
# Use reshape when in doubt — it handles non-contiguous tensors too
c = x.view(4, 3)

# -1 means "figure it out for me"
d = x.reshape(3, -1)   # 12 / 3 = 4 columns → [3, 4]
e = x.reshape(-1, 6)   # 12 / 6 = 2 rows → [2, 6]
print(f"Auto-calc: {d.shape}, {e.shape}")

# flatten — reshape to 1D (common before fully-connected layers)
matrix = torch.randn(3, 4)
flat = matrix.flatten()  # or matrix.reshape(-1)
print(f"Flatten: {matrix.shape} → {flat.shape}")

# squeeze & unsqueeze — add/remove dimensions of size 1
x = torch.randn(1, 3, 1, 4)
print(f"Before squeeze: {x.shape}")
print(f"After squeeze:  {x.squeeze().shape}")     # Remove ALL size-1 dims
print(f"Squeeze dim 0:  {x.squeeze(0).shape}")    # Remove specific dim

y = torch.randn(3, 4)
print(f"Unsqueeze(0): {y.unsqueeze(0).shape}")    # Add dim at position 0 → [1,3,4]
print(f"Unsqueeze(1): {y.unsqueeze(1).shape}")    # Add dim at position 1 → [3,1,4]`}
              output={`Original: torch.Size([12]) → Reshaped: torch.Size([3, 4])
Auto-calc: torch.Size([3, 4]), torch.Size([2, 6])
Flatten: torch.Size([3, 4]) → torch.Size([12])
Before squeeze: torch.Size([1, 3, 1, 4])
After squeeze:  torch.Size([3, 4])
Squeeze dim 0:  torch.Size([3, 1, 4])
Unsqueeze(0): torch.Size([1, 3, 4])
Unsqueeze(1): torch.Size([3, 1, 4])`}
              filename="reshaping.py"
            />

            <div className="vs-box">
              <div className="label">⚖️ reshape vs view vs contiguous</div>
              <p>
                <strong>view()</strong> — returns a new view of the SAME data. Fast (no copy), but fails if tensor isn't stored contiguously in memory.<br /><br />
                <strong>reshape()</strong> — tries view first, falls back to copying if needed. Always works.<br /><br />
                <strong>Rule of thumb:</strong> Use <code>reshape()</code> unless you specifically need to guarantee no copy (performance-critical code), then use <code>view()</code> and handle the potential error.
              </p>
            </div>

            <div className="real-world-box">
              <div className="label">🌍 Real-World Example</div>
              <p>
                In a CNN, after convolution layers produce a [batch, channels, height, width] tensor,
                you need to <code>flatten()</code> it to [batch, features] before the final classification layers.
                This is literally <code>x = x.view(x.size(0), -1)</code> — one of the most common lines in PyTorch!
              </p>
            </div>
          </div>

          <div className="concept-card">
            <h3>Concatenation & Stacking</h3>
            <CodeBlock
              code={`a = torch.tensor([[1, 2], [3, 4]])
b = torch.tensor([[5, 6], [7, 8]])

# cat — join along EXISTING dimension
cat_rows = torch.cat([a, b], dim=0)  # Stack vertically
cat_cols = torch.cat([a, b], dim=1)  # Stack horizontally
print(f"cat dim=0: {cat_rows.shape}")  # [4, 2]
print(f"cat dim=1: {cat_cols.shape}")  # [2, 4]

# stack — create a NEW dimension
stacked = torch.stack([a, b], dim=0)
print(f"stack: {stacked.shape}")  # [2, 2, 2] — new dim added!

# split — the reverse of cat
parts = torch.split(cat_rows, 2, dim=0)  # Split into chunks of size 2
print(f"Split: {[p.shape for p in parts]}")`}
              output={`cat dim=0: torch.Size([4, 2])
cat dim=1: torch.Size([2, 4])
stack: torch.Size([2, 2, 2])
Split: [torch.Size([2, 2]), torch.Size([2, 2])]`}
              filename="concat_stack.py"
            />

            <div className="vs-box">
              <div className="label">⚖️ cat vs stack</div>
              <p>
                <strong>cat()</strong> — glues tensors along an existing dimension. Like adding more rows or columns.<br />
                <strong>stack()</strong> — creates a brand new dimension. Like putting sheets into a binder.<br /><br />
                <strong>When to use:</strong> Use <code>cat</code> when combining batches of data. Use <code>stack</code> when collecting individual samples into a batch.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* REDUCTIONS */}
      {activeTab === 'reduction' && (
        <div className="section">
          <div className="concept-card">
            <h3>Reduction Operations — Summarizing Data</h3>
            <p className="desc">These collapse a dimension by computing a summary statistic (sum, mean, max, etc.).</p>
            <CodeBlock
              code={`x = torch.tensor([[1.0, 2.0, 3.0],
                    [4.0, 5.0, 6.0]])

# Global reductions — collapse everything to a scalar
print(f"Sum:  {x.sum()}")       # 21.0
print(f"Mean: {x.mean()}")      # 3.5
print(f"Max:  {x.max()}")       # 6.0
print(f"Min:  {x.min()}")       # 1.0
print(f"Std:  {x.std():.4f}")   # Standard deviation

# Dimensional reductions — collapse along a specific axis
# dim=0: collapse rows (compute across rows for each column)
# dim=1: collapse columns (compute across columns for each row)
print(f"\\nSum along rows (dim=0): {x.sum(dim=0)}")    # [5, 7, 9]
print(f"Sum along cols (dim=1): {x.sum(dim=1)}")     # [6, 15]
print(f"Mean per row (dim=1):   {x.mean(dim=1)}")    # [2, 5]

# keepdim — preserves the reduced dimension (useful for broadcasting)
print(f"\\nWith keepdim: {x.sum(dim=1, keepdim=True).shape}")  # [2, 1]
print(f"Without:      {x.sum(dim=1).shape}")                  # [2]

# argmax/argmin — WHERE is the max/min?
print(f"\\nArgmax (global): {x.argmax()}")          # Index 5 (flat)
print(f"Argmax per row:  {x.argmax(dim=1)}")       # [2, 2] (col index)`}
              output={`Sum:  21.0
Mean: 3.5
Max:  6.0
Min:  1.0
Std:  1.8708

Sum along rows (dim=0): tensor([5., 7., 9.])
Sum along cols (dim=1): tensor([ 6., 15.])
Mean per row (dim=1):   tensor([2., 5.])

With keepdim: torch.Size([2, 1])
Without:      torch.Size([2])

Argmax (global): 5
Argmax per row:  tensor([2, 2])`}
              filename="reductions.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 Real-World Example</div>
              <p>
                <strong>argmax</strong> is how you get predictions from a classifier! Your model outputs scores
                for each class like <code>[0.1, 0.7, 0.2]</code>, and <code>argmax</code> gives you <code>1</code> —
                meaning class 1 (the highest score) is the prediction. This is used in literally every classification model.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* BROADCASTING */}
      {activeTab === 'broadcasting' && (
        <div className="section">
          <div className="concept-card">
            <h3>Broadcasting — Automatic Shape Matching</h3>
            <p className="desc">
              Broadcasting lets you do operations on tensors with different shapes
              without manually resizing them. PyTorch automatically "stretches" smaller tensors.
            </p>
            <CodeBlock
              code={`# Example 1: Scalar + Tensor
x = torch.tensor([1.0, 2.0, 3.0])
result = x + 10  # 10 is "broadcast" to [10, 10, 10]
print(f"[1,2,3] + 10 = {result}")

# Example 2: Vector + Matrix
matrix = torch.tensor([[1.0, 2.0, 3.0],
                        [4.0, 5.0, 6.0]])
bias = torch.tensor([10.0, 20.0, 30.0])  # Shape: [3]

# bias is broadcast to [[10,20,30],[10,20,30]] automatically!
result = matrix + bias
print(f"Matrix + bias:\\n{result}")

# Example 3: Column vector + Row vector → Matrix!
col = torch.tensor([[1.0], [2.0], [3.0]])  # [3, 1]
row = torch.tensor([[10.0, 20.0, 30.0]])   # [1, 3]
outer = col + row  # → [3, 3] matrix!
print(f"\\nOuter addition:\\n{outer}")

# Broadcasting rules:
# 1. Compare shapes from the RIGHT
# 2. Dimensions must be equal, or one must be 1
# 3. Missing dimensions treated as 1
# [3, 4] + [4]    → OK! [4] becomes [1, 4] → broadcast to [3, 4]
# [3, 4] + [3]    → ERROR! 4 ≠ 3 (rightmost dims don't match)
# [3, 1] + [1, 4] → OK! → [3, 4]`}
              output={`[1,2,3] + 10 = tensor([11., 12., 13.])
Matrix + bias:
tensor([[11., 22., 33.],
        [14., 25., 36.]])

Outer addition:
tensor([[11., 21., 31.],
        [12., 22., 32.],
        [13., 23., 33.]])`}
              filename="broadcasting.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 Real-World Example</div>
              <p>
                In every neural network layer, the formula is <code>y = Wx + b</code>.
                The bias <code>b</code> has shape <code>[features]</code> but the batch output <code>Wx</code>
                has shape <code>[batch_size, features]</code>. Broadcasting automatically adds the bias
                to every sample in the batch — without copying the bias vector 32 (or whatever batch size) times!
              </p>
            </div>
          </div>
        </div>
      )}

      <Quiz
        question="What's the difference between x.reshape(3, -1) and x.view(3, -1)?"
        options={[
          "reshape copies data, view doesn't",
          "view only works on contiguous tensors; reshape always works",
          "reshape is slower but more accurate",
          "They are completely identical in all cases",
        ]}
        correctIndex={1}
        explanation="view() requires the tensor to be stored contiguously in memory (no gaps). If you've done a transpose() or permute(), the tensor may not be contiguous, and view() will throw an error. reshape() tries view() first, and if the tensor isn't contiguous, it makes a copy. In practice, use reshape() unless you need to guarantee zero-copy."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
