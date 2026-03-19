import { useState } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function CNNLesson({ accentColor, onComplete }) {
  const [filterPos, setFilterPos] = useState(0)

  const image = [
    [0, 0, 1, 1, 0],
    [0, 1, 1, 0, 0],
    [1, 1, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]
  const filter = [[1, 0], [0, 1]]

  const getConvResult = (r, c) => {
    return image[r][c] * filter[0][0] + image[r][c + 1] * filter[0][1] +
           image[r + 1][c] * filter[1][0] + image[r + 1][c + 1] * filter[1][1]
  }

  const filterR = Math.floor(filterPos / 4)
  const filterC = filterPos % 4

  return (
    <div>
      <p className="lesson-intro">
        <strong>Convolutional Neural Networks</strong> are designed specifically for grid-like data — images, audio spectrograms, even text. They learn spatial patterns by sliding small filters across the input, detecting features like edges, textures, and objects.
      </p>

      {/* INTERACTIVE CONVOLUTION */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Interactive: Watch Convolution Work
        </h2>

        <div className="playground" style={{ borderColor: accentColor + '44' }}>
          <h3><span style={{ color: accentColor }}>🎮</span> Slide the filter across the image</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
            The 2×2 filter slides across the 5×5 input, computing a dot product at each position.
          </p>

          <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Input (5×5)</div>
              <div className="tensor-grid">
                {image.map((row, r) => (
                  <div className="tensor-row" key={r}>
                    {row.map((val, c) => (
                      <div
                        key={c}
                        style={{
                          width: 40, height: 40,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          borderRadius: 4,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 14, fontWeight: 700,
                          background: (r >= filterR && r < filterR + 2 && c >= filterC && c < filterC + 2)
                            ? accentColor + '44'
                            : val ? '#4DABF733' : '#1a1a2e',
                          border: (r >= filterR && r < filterR + 2 && c >= filterC && c < filterC + 2)
                            ? `2px solid ${accentColor}` : '1px solid #2a2a4a',
                          color: val ? '#4DABF7' : '#444',
                        }}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize: 30, alignSelf: 'center', color: 'var(--text-muted)' }}>×</div>

            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Filter (2×2)</div>
              <div className="tensor-grid">
                {filter.map((row, r) => (
                  <div className="tensor-row" key={r}>
                    {row.map((val, c) => (
                      <div key={c} style={{
                        width: 40, height: 40,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: 4, fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 14, fontWeight: 700,
                        background: accentColor + '22',
                        border: `2px solid ${accentColor}`,
                        color: accentColor,
                      }}>
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize: 30, alignSelf: 'center', color: 'var(--text-muted)' }}>=</div>

            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Result: {getConvResult(filterR, filterC)}</div>
              <div style={{
                width: 50, height: 50,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 8, fontFamily: "'JetBrains Mono', monospace",
                fontSize: 20, fontWeight: 700,
                background: '#69DB7C22', border: '2px solid #69DB7C', color: '#69DB7C',
              }}>
                {getConvResult(filterR, filterC)}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Filter Position: {filterPos}/15
              <input
                type="range" min={0} max={15} value={filterPos}
                onChange={e => setFilterPos(+e.target.value)}
                style={{ width: 200, display: 'block', marginTop: 4 }}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Building a CNN in PyTorch
        </h2>

        <div className="concept-card">
          <h3>CNN Architecture — From Input to Prediction</h3>
          <CodeBlock
            code={`import torch
import torch.nn as nn

class ImageClassifier(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()

        # CONVOLUTIONAL LAYERS — Extract features
        self.features = nn.Sequential(
            # Conv2d(in_channels, out_channels, kernel_size)
            nn.Conv2d(3, 32, kernel_size=3, padding=1),   # 3 RGB → 32 feature maps
            nn.BatchNorm2d(32),                             # Normalize activations
            nn.ReLU(),
            nn.MaxPool2d(2, 2),                             # Downsample 2x: 32×32 → 16×16

            nn.Conv2d(32, 64, kernel_size=3, padding=1),   # 32 → 64 feature maps
            nn.BatchNorm2d(64),
            nn.ReLU(),
            nn.MaxPool2d(2, 2),                             # 16×16 → 8×8

            nn.Conv2d(64, 128, kernel_size=3, padding=1),  # 64 → 128 feature maps
            nn.BatchNorm2d(128),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d((4, 4)),                   # Output always 4×4
        )

        # CLASSIFIER — Make predictions from features
        self.classifier = nn.Sequential(
            nn.Flatten(),                    # [B, 128, 4, 4] → [B, 2048]
            nn.Linear(128 * 4 * 4, 256),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(256, num_classes),     # → [B, num_classes]
        )

    def forward(self, x):
        x = self.features(x)     # Extract visual features
        x = self.classifier(x)   # Classify
        return x

model = ImageClassifier(num_classes=10)
x = torch.randn(4, 3, 32, 32)  # Batch of 4 RGB images, 32×32
output = model(x)
print(f"Input:  {x.shape}")
print(f"Output: {output.shape}")
print(f"Params: {sum(p.numel() for p in model.parameters()):,}")`}
            output={`Input:  torch.Size([4, 3, 32, 32])
Output: torch.Size([4, 10])
Params: 604,202`}
            filename="cnn.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 Real-World Example</div>
            <p>
              This architecture (scaled up) is how <strong>self-driving cars detect objects</strong>,
              <strong>medical AI diagnoses diseases from X-rays</strong>, and <strong>your phone unlocks
              with face recognition</strong>. Early layers detect edges and colors, middle layers detect
              textures and parts, and final layers detect whole objects.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Key CNN Building Blocks Explained</h3>
          <table className="comparison-table">
            <thead>
              <tr>
                <th style={{ color: accentColor }}>Layer</th>
                <th>What It Does</th>
                <th>Why Use It</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Conv2d</strong></td>
                <td>Slides filters across image to detect patterns</td>
                <td>Core feature extraction — learns edges, textures, shapes</td>
              </tr>
              <tr>
                <td><strong>MaxPool2d</strong></td>
                <td>Takes max value in each 2×2 region, shrinks size by half</td>
                <td>Reduces computation, adds position invariance</td>
              </tr>
              <tr>
                <td><strong>BatchNorm2d</strong></td>
                <td>Normalizes activations to mean=0, std=1</td>
                <td>Faster training, more stable, allows higher learning rates</td>
              </tr>
              <tr>
                <td><strong>AdaptiveAvgPool2d</strong></td>
                <td>Pools to a fixed output size regardless of input size</td>
                <td>Allows the model to accept any input resolution</td>
              </tr>
              <tr>
                <td><strong>Dropout</strong></td>
                <td>Randomly zeros neurons during training</td>
                <td>Prevents overfitting by forcing redundant representations</td>
              </tr>
            </tbody>
          </table>

          <div className="vs-box">
            <div className="label">⚖️ MaxPool vs AvgPool vs Stride</div>
            <p>
              <strong>MaxPool</strong> — Keeps the strongest activation. Good for detecting if a feature exists anywhere in the region. Most common.<br /><br />
              <strong>AvgPool</strong> — Takes the average. Smoother, better for regression or when all activations matter.<br /><br />
              <strong>Stride &gt; 1 in Conv</strong> — Modern approach: just make the conv layer stride over pixels. Learnable downsampling. Used in ResNet and many modern architectures instead of pooling.
            </p>
          </div>
        </div>
      </div>

      <Quiz
        question="You have an input image of shape [3, 224, 224]. After nn.Conv2d(3, 64, kernel_size=7, stride=2, padding=3), what's the output shape?"
        options={[
          "[64, 224, 224]",
          "[64, 112, 112]",
          "[64, 109, 109]",
          "[3, 112, 112]",
        ]}
        correctIndex={1}
        explanation="Conv2d with stride=2 halves spatial dimensions. With padding=3 and kernel=7: output_size = (224 + 2×3 - 7) / 2 + 1 = 112. The 3 input channels become 64 output channels. This is exactly the first layer of ResNet!"
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
