import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

export default function FunctionComparisons({ accentColor, onComplete }) {
  const [activeComparison, setActiveComparison] = useState('activations')

  const comparisons = [
    { id: 'activations', label: 'Activations' },
    { id: 'losses', label: 'Loss Functions' },
    { id: 'optimizers', label: 'Optimizers' },
    { id: 'layers', label: 'Layer Types' },
    { id: 'normalization', label: 'Normalization' },
    { id: 'creation', label: 'Tensor Creation' },
  ]

  return (
    <div>
      <p className="lesson-intro">
        One of the hardest parts of learning PyTorch is knowing <em>which</em> function to use and <em>why</em>.
        This reference compares similar functions head-to-head with clear decision criteria.
      </p>

      <div className="tab-bar">
        {comparisons.map(c => (
          <button
            key={c.id}
            className={`tab-btn ${activeComparison === c.id ? 'active' : ''}`}
            style={activeComparison === c.id ? { background: accentColor } : {}}
            onClick={() => setActiveComparison(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {activeComparison === 'activations' && (
        <div className="section">
          <div className="concept-card">
            <h3>Activation Function Decision Guide</h3>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Function</th>
                  <th>Formula</th>
                  <th>Output Range</th>
                  <th>Use When</th>
                  <th>Avoid When</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong style={{ color: '#FF6B6B' }}>ReLU</strong></td>
                  <td>max(0, x)</td>
                  <td>[0, ∞)</td>
                  <td>Default for hidden layers. Start here.</td>
                  <td>Output needs to be negative or bounded</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#FFA94D' }}>LeakyReLU</strong></td>
                  <td>max(0.01x, x)</td>
                  <td>(-∞, ∞)</td>
                  <td>Neurons are "dying" (stuck at 0). GANs.</td>
                  <td>ReLU already works fine</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#FFD43B' }}>GELU</strong></td>
                  <td>x × Φ(x)</td>
                  <td>≈(-0.17, ∞)</td>
                  <td>Transformers (BERT, GPT). Modern architectures.</td>
                  <td>Older/simpler models where ReLU is fine</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#69DB7C' }}>Sigmoid</strong></td>
                  <td>1/(1+e⁻ˣ)</td>
                  <td>(0, 1)</td>
                  <td>Binary classification output. LSTM gates.</td>
                  <td>Hidden layers (causes vanishing gradients)</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#4DABF7' }}>Tanh</strong></td>
                  <td>(eˣ-e⁻ˣ)/(eˣ+e⁻ˣ)</td>
                  <td>(-1, 1)</td>
                  <td>RNN hidden states. Output centered around 0.</td>
                  <td>Deep networks (gradient issues)</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#9775FA' }}>Softmax</strong></td>
                  <td>eˣⁱ / Σeˣʲ</td>
                  <td>(0, 1), sums to 1</td>
                  <td>Multi-class classification (ONLY output layer).</td>
                  <td>With CrossEntropyLoss (it's included!)</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#DA77F2' }}>SiLU/Swish</strong></td>
                  <td>x × σ(x)</td>
                  <td>≈(-0.28, ∞)</td>
                  <td>EfficientNet, modern vision models.</td>
                  <td>When GELU/ReLU works fine</td>
                </tr>
              </tbody>
            </table>

            <CodeBlock
              code={`# Decision tree for activation functions:
#
# Is this the OUTPUT layer?
# ├── YES → What's the task?
# │   ├── Binary classification → Sigmoid (or nothing + BCEWithLogitsLoss)
# │   ├── Multi-class → Nothing! (CrossEntropyLoss includes softmax)
# │   ├── Regression → No activation (linear output)
# │   └── Bounded regression [0,1] → Sigmoid
# │
# └── NO → Is this a HIDDEN layer?
#     ├── Standard network → ReLU (default)
#     ├── Transformer/NLP → GELU
#     ├── GAN generator → LeakyReLU
#     ├── RNN/LSTM → Tanh (already built in)
#     └── Modern vision → SiLU/Swish`}
              filename="activation_guide.py"
              language="python"
            />
          </div>
        </div>
      )}

      {activeComparison === 'losses' && (
        <div className="section">
          <div className="concept-card">
            <h3>Loss Function Decision Guide</h3>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Task</th>
                  <th>Loss Function</th>
                  <th>Model Output</th>
                  <th>Label Format</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Regression</strong> (predict a number)</td>
                  <td>MSELoss</td>
                  <td>Raw value (no activation)</td>
                  <td>Float number</td>
                </tr>
                <tr>
                  <td><strong>Robust Regression</strong></td>
                  <td>L1Loss or SmoothL1Loss</td>
                  <td>Raw value</td>
                  <td>Float number</td>
                </tr>
                <tr>
                  <td><strong>Binary Classification</strong></td>
                  <td>BCEWithLogitsLoss</td>
                  <td>Raw logit (no sigmoid!)</td>
                  <td>0.0 or 1.0</td>
                </tr>
                <tr>
                  <td><strong>Multi-class</strong> (one of N)</td>
                  <td>CrossEntropyLoss</td>
                  <td>Raw logits (no softmax!)</td>
                  <td>Class index (int)</td>
                </tr>
                <tr>
                  <td><strong>Multi-label</strong> (many of N)</td>
                  <td>BCEWithLogitsLoss</td>
                  <td>Raw logits per label</td>
                  <td>Binary vector</td>
                </tr>
                <tr>
                  <td><strong>Object Detection</strong></td>
                  <td>SmoothL1Loss + CE</td>
                  <td>Boxes + classes</td>
                  <td>Box coords + class</td>
                </tr>
                <tr>
                  <td><strong>Similarity Learning</strong></td>
                  <td>TripletMarginLoss</td>
                  <td>Embeddings</td>
                  <td>Anchor, positive, negative</td>
                </tr>
              </tbody>
            </table>

            <div className="callout info">
              <span className="callout-icon">📝</span>
              <div className="callout-content">
                <h4>Key Insight</h4>
                <p>
                  Notice the pattern: PyTorch loss functions with "WithLogits" in the name include
                  the activation (sigmoid/softmax) internally. So your model should output RAW logits —
                  no activation on the last layer. This is more numerically stable than applying
                  sigmoid/softmax yourself.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeComparison === 'optimizers' && (
        <div className="section">
          <div className="concept-card">
            <h3>Optimizer Decision Guide</h3>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Optimizer</th>
                  <th>Typical LR</th>
                  <th>Best For</th>
                  <th>Key Feature</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>SGD + Momentum</strong></td>
                  <td>0.01 - 0.1</td>
                  <td>CNNs, computer vision</td>
                  <td>Best generalization, needs LR scheduling</td>
                </tr>
                <tr>
                  <td><strong>Adam</strong></td>
                  <td>0.001 (1e-3)</td>
                  <td>Quick prototyping</td>
                  <td>Adaptive LR per parameter, fast convergence</td>
                </tr>
                <tr>
                  <td><strong>AdamW</strong></td>
                  <td>0.001 (1e-3)</td>
                  <td>Transformers, NLP, modern default</td>
                  <td>Correct weight decay, better than Adam</td>
                </tr>
                <tr>
                  <td><strong>RMSprop</strong></td>
                  <td>0.001</td>
                  <td>RNNs, RL</td>
                  <td>Good for non-stationary objectives</td>
                </tr>
              </tbody>
            </table>

            <CodeBlock
              code={`# Quick decision:
#
# "I'm just getting started / prototyping"
#     → AdamW(params, lr=0.001)
#
# "I'm training a Transformer / language model"
#     → AdamW(params, lr=0.001, weight_decay=0.01)
#       with linear warmup + cosine decay scheduler
#
# "I'm training a CNN for image classification"
#     → SGD(params, lr=0.1, momentum=0.9, weight_decay=1e-4)
#       with StepLR or CosineAnnealingLR
#
# "I'm fine-tuning a pretrained model"
#     → AdamW with LOWER lr: 1e-5 to 5e-5 for pretrained layers
#       Higher lr: 1e-3 for new layers`}
              filename="optimizer_guide.py"
              language="python"
            />
          </div>
        </div>
      )}

      {activeComparison === 'layers' && (
        <div className="section">
          <div className="concept-card">
            <h3>Layer Type Decision Guide</h3>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Layer</th>
                  <th>Input Type</th>
                  <th>Best For</th>
                  <th>Key Idea</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>nn.Linear</strong></td>
                  <td>1D features</td>
                  <td>Tabular data, final classifier</td>
                  <td>y = Wx + b, fully connected</td>
                </tr>
                <tr>
                  <td><strong>nn.Conv2d</strong></td>
                  <td>2D images</td>
                  <td>Image features, spatial patterns</td>
                  <td>Sliding filters, parameter sharing</td>
                </tr>
                <tr>
                  <td><strong>nn.Conv1d</strong></td>
                  <td>1D sequences</td>
                  <td>Time series, audio, text</td>
                  <td>Like Conv2d but for sequences</td>
                </tr>
                <tr>
                  <td><strong>nn.LSTM</strong></td>
                  <td>Sequences</td>
                  <td>Time series, text (sequential)</td>
                  <td>Memory + gates, sequential processing</td>
                </tr>
                <tr>
                  <td><strong>nn.GRU</strong></td>
                  <td>Sequences</td>
                  <td>Like LSTM but simpler</td>
                  <td>Fewer params, similar performance</td>
                </tr>
                <tr>
                  <td><strong>nn.Embedding</strong></td>
                  <td>Integer IDs</td>
                  <td>Words, categories, user/item IDs</td>
                  <td>Lookup table: ID → vector</td>
                </tr>
                <tr>
                  <td><strong>nn.TransformerEncoder</strong></td>
                  <td>Sequences</td>
                  <td>NLP, modern architectures</td>
                  <td>Self-attention, parallel processing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeComparison === 'normalization' && (
        <div className="section">
          <div className="concept-card">
            <h3>Normalization Layer Decision Guide</h3>
            <p className="desc">
              Normalization layers stabilize training by keeping activations in a reasonable range.
              They're why modern networks can be 100+ layers deep.
            </p>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Layer</th>
                  <th>Normalizes Across</th>
                  <th>Best For</th>
                  <th>Batch Size Dependent?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>BatchNorm</strong></td>
                  <td>Batch dimension</td>
                  <td>CNNs (standard choice)</td>
                  <td>YES — breaks with small batches</td>
                </tr>
                <tr>
                  <td><strong>LayerNorm</strong></td>
                  <td>Feature dimension</td>
                  <td>Transformers, RNNs, NLP</td>
                  <td>NO — works with any batch size</td>
                </tr>
                <tr>
                  <td><strong>GroupNorm</strong></td>
                  <td>Channel groups</td>
                  <td>CNNs with small batches</td>
                  <td>NO — good when BatchNorm fails</td>
                </tr>
                <tr>
                  <td><strong>InstanceNorm</strong></td>
                  <td>Each sample independently</td>
                  <td>Style transfer, image generation</td>
                  <td>NO</td>
                </tr>
              </tbody>
            </table>

            <CodeBlock
              code={`# Decision:
# Building a CNN?
#   → BatchNorm2d (if batch_size >= 16)
#   → GroupNorm (if batch_size < 16)
#
# Building a Transformer/RNN?
#   → LayerNorm (always)
#
# Building a GAN or style transfer model?
#   → InstanceNorm (or no norm in discriminator)

import torch.nn as nn

# BatchNorm: normalize across the batch
bn = nn.BatchNorm2d(64)      # 64 channels

# LayerNorm: normalize across features
ln = nn.LayerNorm(512)        # 512-dim features

# GroupNorm: split channels into groups
gn = nn.GroupNorm(32, 64)     # 32 groups of 64 channels`}
              filename="normalization_guide.py"
            />
          </div>
        </div>
      )}

      {activeComparison === 'creation' && (
        <div className="section">
          <div className="concept-card">
            <h3>Tensor Creation Function Guide</h3>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ color: accentColor }}>Function</th>
                  <th>Creates</th>
                  <th>Use When</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>torch.tensor(data)</strong></td>
                  <td>Tensor from existing data</td>
                  <td>Converting lists/arrays to tensors</td>
                </tr>
                <tr>
                  <td><strong>torch.zeros(shape)</strong></td>
                  <td>All zeros</td>
                  <td>Initializing accumulators, padding, masks</td>
                </tr>
                <tr>
                  <td><strong>torch.ones(shape)</strong></td>
                  <td>All ones</td>
                  <td>Masks, bias init, scaling factors</td>
                </tr>
                <tr>
                  <td><strong>torch.randn(shape)</strong></td>
                  <td>Normal distribution (mean=0, std=1)</td>
                  <td>Weight initialization, noise injection</td>
                </tr>
                <tr>
                  <td><strong>torch.rand(shape)</strong></td>
                  <td>Uniform [0, 1)</td>
                  <td>Probability thresholds, dropout masks</td>
                </tr>
                <tr>
                  <td><strong>torch.arange(start, end, step)</strong></td>
                  <td>Evenly spaced integers</td>
                  <td>Indices, position encodings</td>
                </tr>
                <tr>
                  <td><strong>torch.linspace(start, end, steps)</strong></td>
                  <td>Evenly spaced floats</td>
                  <td>Interpolation, smooth curves, plotting</td>
                </tr>
                <tr>
                  <td><strong>torch.eye(n)</strong></td>
                  <td>Identity matrix</td>
                  <td>Linear algebra, initialization</td>
                </tr>
                <tr>
                  <td><strong>torch.empty(shape)</strong></td>
                  <td>Uninitialized (garbage values)</td>
                  <td>Performance — when you'll fill it immediately</td>
                </tr>
                <tr>
                  <td><strong>torch.zeros_like(x)</strong></td>
                  <td>Zeros matching x's shape/dtype/device</td>
                  <td>Creating tensors on same device as another</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
