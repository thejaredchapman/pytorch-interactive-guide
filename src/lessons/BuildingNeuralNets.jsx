import { useState } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function BuildingNeuralNets({ accentColor, onComplete }) {
  const [activeLayer, setActiveLayer] = useState(null)

  const layers = [
    { name: 'Input', nodes: 4, color: '#FF6B6B', desc: 'Raw features (e.g., pixel values, word embeddings)' },
    { name: 'Hidden 1', nodes: 6, color: '#FFA94D', desc: 'Learns low-level patterns (edges, word relationships)' },
    { name: 'Hidden 2', nodes: 6, color: '#FFD43B', desc: 'Combines patterns into complex features' },
    { name: 'Output', nodes: 3, color: '#69DB7C', desc: 'Final predictions (class scores, values)' },
  ]

  return (
    <div>
      <p className="lesson-intro">
        Neural networks are just layers of math stacked together. Each layer transforms data,
        and PyTorch's <code>nn.Module</code> makes it easy to build, train, and compose them.
        Let's build one from scratch!
      </p>

      {/* INTERACTIVE NEURAL NET VISUALIZATION */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Interactive Network Architecture
        </h2>

        <div className="playground" style={{ borderColor: accentColor + '44' }}>
          <h3><span style={{ color: accentColor }}>🎮</span> Click a layer to learn about it</h3>

          <div className="nn-viz">
            {layers.map((layer, li) => (
              <div key={li} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                  className="nn-layer"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveLayer(activeLayer === li ? null : li)}
                >
                  <div className="layer-label" style={{ color: layer.color }}>{layer.name}</div>
                  {Array.from({ length: layer.nodes }).map((_, ni) => (
                    <motion.div
                      key={ni}
                      className="nn-node"
                      style={{
                        background: `${layer.color}33`,
                        border: `2px solid ${layer.color}`,
                        color: layer.color,
                      }}
                      whileHover={{ scale: 1.3 }}
                      animate={{
                        boxShadow: activeLayer === li ? `0 0 15px ${layer.color}` : 'none',
                      }}
                    >
                      {li === 0 ? `x${ni + 1}` : li === layers.length - 1 ? `y${ni + 1}` : ''}
                    </motion.div>
                  ))}
                </div>
                {li < layers.length - 1 && (
                  <div className="nn-connections">
                    <span>→</span><span>→</span><span>→</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {activeLayer !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: layers[activeLayer].color + '11',
                border: `1px solid ${layers[activeLayer].color}33`,
                borderRadius: 10,
                padding: 16,
                marginTop: 16,
              }}
            >
              <strong style={{ color: layers[activeLayer].color }}>{layers[activeLayer].name} Layer</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: 6, fontSize: 14 }}>
                {layers[activeLayer].desc}
              </p>
              <p style={{ color: 'var(--text-muted)', marginTop: 4, fontSize: 13 }}>
                Neurons: {layers[activeLayer].nodes} |
                Parameters: ~{activeLayer > 0 ? layers[activeLayer].nodes * layers[activeLayer - 1].nodes + layers[activeLayer].nodes : 0}
                (weights + biases)
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          nn.Module — The Building Block
        </h2>

        <div className="concept-card">
          <h3>Your First Neural Network</h3>
          <p className="desc">
            Every model in PyTorch inherits from <code>nn.Module</code>. You define layers in <code>__init__</code>
            and describe how data flows in <code>forward</code>.
          </p>
          <CodeBlock
            code={`import torch
import torch.nn as nn

class SimpleClassifier(nn.Module):
    def __init__(self, input_size, hidden_size, num_classes):
        super().__init__()  # Always call this first!

        # Define layers
        self.layer1 = nn.Linear(input_size, hidden_size)   # Fully connected
        self.relu = nn.ReLU()                               # Activation
        self.layer2 = nn.Linear(hidden_size, hidden_size)
        self.layer3 = nn.Linear(hidden_size, num_classes)
        self.dropout = nn.Dropout(0.3)  # Randomly zero 30% of neurons

    def forward(self, x):
        # Define how data flows through the network
        x = self.layer1(x)    # Linear: y = Wx + b
        x = self.relu(x)      # Activation: keep positive, zero negative
        x = self.dropout(x)   # Regularization: prevent overfitting
        x = self.layer2(x)
        x = self.relu(x)
        x = self.layer3(x)    # Output layer (no activation — loss fn handles it)
        return x

# Create the model
model = SimpleClassifier(input_size=784, hidden_size=256, num_classes=10)

# Check it out
print(model)
print(f"\\nTotal parameters: {sum(p.numel() for p in model.parameters()):,}")`}
            output={`SimpleClassifier(
  (layer1): Linear(in_features=784, out_features=256, bias=True)
  (relu): ReLU()
  (layer2): Linear(in_features=256, out_features=256, bias=True)
  (layer3): Linear(in_features=256, out_features=10, bias=True)
  (dropout): Dropout(p=0.3, inplace=False)
)

Total parameters: 269,322`}
            filename="first_network.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 Real-World Example</div>
            <p>
              This exact architecture (with MNIST's 28×28=784 input pixels, 256 hidden neurons, 10 digit classes)
              can classify handwritten digits with ~98% accuracy. It's literally how digit recognition
              works in postal systems!
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>nn.Sequential — The Quick Way</h3>
          <p className="desc">
            When your network is a simple chain (data flows straight through), use <code>nn.Sequential</code>
            to skip writing a class entirely.
          </p>
          <CodeBlock
            code={`import torch.nn as nn

# Sequential: layers execute in order, no need for a custom forward()
model = nn.Sequential(
    nn.Linear(784, 256),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(256, 128),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(128, 10),
)

# Test with random input
x = torch.randn(32, 784)  # Batch of 32 images
output = model(x)
print(f"Input:  {x.shape}")
print(f"Output: {output.shape}")  # [32, 10] — 10 class scores per image`}
            output={`Input:  torch.Size([32, 784])
Output: torch.Size([32, 10])`}
            filename="sequential.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ nn.Module class vs nn.Sequential</div>
            <p>
              <strong>nn.Sequential</strong> — Quick, clean, less code. Use when data flows straight through (A → B → C). No branching, no skip connections, no custom logic.<br /><br />
              <strong>Custom nn.Module</strong> — Full control. Use when you need: skip connections (ResNet), multiple inputs/outputs, conditional logic, or anything non-linear in architecture.<br /><br />
              <strong>Rule:</strong> Start with Sequential. Switch to a custom Module when Sequential can't express what you need.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Activation Functions — Bringing Non-Linearity</h3>
          <p className="desc">
            Without activations, stacking linear layers is pointless — multiple linear transformations
            collapse into a single linear transformation. Activations let the network learn curves, not just lines.
          </p>
          <CodeBlock
            code={`import torch.nn as nn

# ReLU: max(0, x) — The most popular. Fast, simple, works great.
# USE WHEN: Default choice for hidden layers
relu = nn.ReLU()

# LeakyReLU: max(0.01x, x) — Like ReLU but doesn't "kill" negative values
# USE WHEN: You're getting "dead neurons" (many outputs stuck at 0)
leaky = nn.LeakyReLU(negative_slope=0.01)

# GELU: x * Φ(x) — Smooth approximation of ReLU
# USE WHEN: Transformers, NLP models (used in BERT, GPT)
gelu = nn.GELU()

# Sigmoid: 1/(1+e^-x) — Squashes to (0, 1)
# USE WHEN: Binary classification output, gates in LSTMs
sigmoid = nn.Sigmoid()

# Tanh: (e^x - e^-x)/(e^x + e^-x) — Squashes to (-1, 1)
# USE WHEN: Output needs to be centered around 0, RNN hidden states
tanh = nn.Tanh()

# Softmax: e^xi / Σ(e^xj) — Converts scores to probabilities
# USE WHEN: Multi-class classification OUTPUT layer
# NOTE: Usually DON'T add this to your model — CrossEntropyLoss includes it!
softmax = nn.Softmax(dim=1)

# Example
x = torch.tensor([-2.0, -1.0, 0.0, 1.0, 2.0])
print(f"Input:   {x.tolist()}")
print(f"ReLU:    {relu(x).tolist()}")
print(f"Sigmoid: {[f'{v:.3f}' for v in sigmoid(x).tolist()]}")
print(f"Tanh:    {[f'{v:.3f}' for v in tanh(x).tolist()]}")`}
            output={`Input:   [-2.0, -1.0, 0.0, 1.0, 2.0]
ReLU:    [0.0, 0.0, 0.0, 1.0, 2.0]
Sigmoid: ['0.119', '0.269', '0.500', '0.731', '0.881']
Tanh:    ['-0.964', '-0.762', '0.000', '0.762', '0.964']`}
            filename="activations.py"
          />
        </div>
      </div>

      <Quiz
        question="You're building a model that predicts whether an email is spam (yes/no). What activation should the output layer use?"
        options={[
          "ReLU — it's the default choice",
          "Sigmoid — it outputs a probability between 0 and 1",
          "Softmax — it converts to probabilities",
          "No activation — use raw output",
        ]}
        correctIndex={1}
        explanation="Sigmoid squashes output to (0, 1), perfect for binary classification — it gives you a probability. If output > 0.5, it's spam. Softmax is for multi-class (3+ classes). ReLU doesn't bound the output. In practice, you'd use nn.BCEWithLogitsLoss which includes sigmoid, so you might actually use option D in your model and let the loss function handle it!"
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
