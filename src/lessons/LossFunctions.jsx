import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function LossFunctions({ accentColor, onComplete }) {
  return (
    <div>
      <p className="lesson-intro">
        A <strong>loss function</strong> measures how wrong your model's predictions are.
        The goal of training is to minimize this number. Choosing the right loss function is as important as choosing the right model architecture.
      </p>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          The Big Three Loss Functions
        </h2>

        <div className="concept-card">
          <h3 style={{ color: '#FF6B6B' }}>1. MSELoss — Mean Squared Error (Regression)</h3>
          <p className="desc">
            Measures the average squared difference between predictions and actual values.
            Squaring means bigger mistakes are punished WAY more than small ones.
          </p>

          <div className="math-formula">
            MSE = (1/n) × Σ(predicted - actual)²
          </div>

          <CodeBlock
            code={`import torch
import torch.nn as nn

# MSELoss — for REGRESSION (predicting continuous values)
criterion = nn.MSELoss()

predicted = torch.tensor([2.5, 0.0, 2.1, 7.8])
actual    = torch.tensor([3.0, -0.5, 2.0, 8.0])

loss = criterion(predicted, actual)
print(f"MSE Loss: {loss.item():.4f}")
# = ((2.5-3)² + (0-(-0.5))² + (2.1-2)² + (7.8-8)²) / 4
# = (0.25 + 0.25 + 0.01 + 0.04) / 4 = 0.1375`}
            output={`MSE Loss: 0.1375`}
            filename="mse_loss.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 When to Use</div>
            <p>
              <strong>Predicting house prices</strong> ($350K actual, $340K predicted → error of $10K²).<br />
              <strong>Temperature forecasting</strong>, <strong>stock price prediction</strong>, any time output is a continuous number.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3 style={{ color: '#4DABF7' }}>2. CrossEntropyLoss — Multi-Class Classification</h3>
          <p className="desc">
            THE loss function for classification. It combines LogSoftmax + NLLLoss in one step.
            It measures how different your predicted probability distribution is from the true one.
          </p>

          <div className="math-formula">
            CE = -Σ actual_class × log(predicted_probability)
          </div>

          <CodeBlock
            code={`# CrossEntropyLoss — for MULTI-CLASS classification
criterion = nn.CrossEntropyLoss()

# Model outputs RAW scores (logits), NOT probabilities!
# Shape: [batch_size, num_classes]
logits = torch.tensor([[2.0, 1.0, 0.1],   # Sample 1: likely class 0
                        [0.5, 2.5, 0.3]])   # Sample 2: likely class 1

# Labels are class INDICES, not one-hot!
labels = torch.tensor([0, 1])  # Sample 1 is class 0, sample 2 is class 1

loss = criterion(logits, labels)
print(f"CrossEntropy Loss: {loss.item():.4f}")

# What CrossEntropyLoss does internally:
# 1. Apply softmax to get probabilities:
#    [2.0, 1.0, 0.1] → [0.659, 0.242, 0.099]
# 2. Take the log of the correct class probability:
#    log(0.659) = -0.417, log(0.774) = -0.256
# 3. Average the negative logs:
#    -((-0.417) + (-0.256)) / 2 = 0.337

# IMPORTANT: Do NOT add softmax to your model when using CrossEntropyLoss!
# It's already included. Adding it would apply softmax TWICE.`}
            output={`CrossEntropy Loss: 0.3365`}
            filename="cross_entropy.py"
          />

          <div className="callout warning">
            <span className="callout-icon">⚠️</span>
            <div className="callout-content">
              <h4>#1 Beginner Mistake</h4>
              <p>
                Adding <code>nn.Softmax()</code> as the last layer of your model AND using <code>nn.CrossEntropyLoss()</code>.
                This applies softmax TWICE and makes training terrible. Either use raw logits + CrossEntropyLoss (recommended)
                or softmax output + NLLLoss.
              </p>
            </div>
          </div>

          <div className="real-world-box">
            <div className="label">🌍 When to Use</div>
            <p>
              <strong>Image classification</strong> (cat/dog/bird), <strong>text categorization</strong> (spam/not-spam/promotion),
              <strong>language modeling</strong> (predicting the next word from a vocabulary of 50K words).
              Basically any time the answer is one choice from a list.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3 style={{ color: '#69DB7C' }}>3. BCEWithLogitsLoss — Binary / Multi-Label Classification</h3>
          <p className="desc">
            For binary (yes/no) or multi-label (an item can belong to MULTIPLE classes) problems.
          </p>

          <CodeBlock
            code={`# BCEWithLogitsLoss — includes sigmoid internally
criterion = nn.BCEWithLogitsLoss()

# Binary: Is this email spam?
logits = torch.tensor([1.5, -0.5, 2.0])   # Raw model outputs
labels = torch.tensor([1.0, 0.0, 1.0])    # 1=spam, 0=not spam

loss = criterion(logits, labels)
print(f"BCE Loss: {loss.item():.4f}")

# Multi-label: What genres is this movie?
# A movie can be BOTH comedy AND romance (unlike multi-class)
movie_logits = torch.tensor([[1.2, -0.5, 2.0, 0.3]])  # [comedy, horror, romance, sci-fi]
movie_labels = torch.tensor([[1.0, 0.0, 1.0, 0.0]])   # It's a romantic comedy

loss = criterion(movie_logits, movie_labels)
print(f"Multi-label Loss: {loss.item():.4f}")`}
            output={`BCE Loss: 0.2784
Multi-label Loss: 0.4292`}
            filename="bce_loss.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ CrossEntropyLoss vs BCEWithLogitsLoss</div>
            <p>
              <strong>CrossEntropyLoss</strong> — Each sample belongs to exactly ONE class. Classes are mutually exclusive.
              "Is this a cat, dog, or bird?" (It can only be one.)<br /><br />
              <strong>BCEWithLogitsLoss</strong> — Each sample can have MULTIPLE labels simultaneously.
              "What tags apply to this photo?" (It can be landscape AND nature AND sunset at the same time.)
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Other Useful Loss Functions
        </h2>

        <div className="concept-card">
          <table className="comparison-table">
            <thead>
              <tr>
                <th style={{ color: accentColor }}>Loss Function</th>
                <th>Use Case</th>
                <th>Why Choose It</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>L1Loss (MAE)</strong></td>
                <td>Regression</td>
                <td>Less sensitive to outliers than MSE. Good when data has extreme values.</td>
              </tr>
              <tr>
                <td><strong>SmoothL1Loss</strong></td>
                <td>Object detection</td>
                <td>Best of both: MSE for small errors, L1 for large. Used in Faster R-CNN.</td>
              </tr>
              <tr>
                <td><strong>KLDivLoss</strong></td>
                <td>Distribution matching</td>
                <td>Measures how one probability distribution differs from another. Used in VAEs.</td>
              </tr>
              <tr>
                <td><strong>TripletMarginLoss</strong></td>
                <td>Similarity learning</td>
                <td>Makes similar items close, different items far apart. Face recognition, search.</td>
              </tr>
              <tr>
                <td><strong>CosineEmbeddingLoss</strong></td>
                <td>Sentence similarity</td>
                <td>Measures angle between vectors. Good for text/embedding similarity.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <Quiz
        question="You're building a model that tags photos with ALL applicable categories (nature, people, indoor, food — a photo can have multiple tags). Which loss function?"
        options={[
          "CrossEntropyLoss — it's for classification",
          "MSELoss — treat tags as continuous values",
          "BCEWithLogitsLoss — it handles multi-label problems",
          "NLLLoss — it computes negative log likelihood",
        ]}
        correctIndex={2}
        explanation="BCEWithLogitsLoss treats each label independently — it computes a separate binary cross-entropy for each tag. A photo can be tagged as both 'nature' AND 'food' simultaneously. CrossEntropyLoss forces exactly one class per sample, which doesn't work here."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
