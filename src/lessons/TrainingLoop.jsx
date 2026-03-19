import { useState } from 'react'
import { motion } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function TrainingLoop({ accentColor, onComplete }) {
  const [epoch, setEpoch] = useState(0)
  const [isTraining, setIsTraining] = useState(false)
  const [losses, setLosses] = useState([])

  const simulateTraining = () => {
    setIsTraining(true)
    setLosses([])
    setEpoch(0)
    let currentLoss = 2.5
    const newLosses = []

    const step = (i) => {
      if (i > 10) {
        setIsTraining(false)
        return
      }
      currentLoss *= (0.7 + Math.random() * 0.15)
      newLosses.push({ epoch: i, loss: +currentLoss.toFixed(4) })
      setLosses([...newLosses])
      setEpoch(i)
      setTimeout(() => step(i + 1), 400)
    }
    step(1)
  }

  return (
    <div>
      <p className="lesson-intro">
        The training loop is where everything comes together — data loading, forward pass, loss computation,
        backward pass, and parameter updates. It's the heartbeat of model training.
      </p>

      {/* INTERACTIVE TRAINING SIMULATOR */}
      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Interactive Training Simulator
        </h2>

        <div className="playground" style={{ borderColor: accentColor + '44' }}>
          <h3><span style={{ color: accentColor }}>🎮</span> Watch a Model Train</h3>

          <div className="playground-controls">
            <label>
              &nbsp;
              <button
                style={{ background: isTraining ? '#666' : accentColor }}
                onClick={simulateTraining}
                disabled={isTraining}
              >
                {isTraining ? '⏳ Training...' : '▶ Start Training'}
              </button>
            </label>
          </div>

          {losses.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 120, padding: '0 8px' }}>
                {losses.map((l, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.min(l.loss / 2.5 * 100, 100)}%` }}
                    style={{
                      flex: 1,
                      background: `linear-gradient(to top, ${accentColor}, ${accentColor}88)`,
                      borderRadius: '4px 4px 0 0',
                      minWidth: 20,
                      position: 'relative',
                    }}
                    title={`Epoch ${l.epoch}: Loss = ${l.loss}`}
                  >
                    <span style={{
                      position: 'absolute',
                      top: -18,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: 10,
                      fontFamily: "'JetBrains Mono', monospace",
                      color: accentColor,
                      whiteSpace: 'nowrap',
                    }}>
                      {l.loss}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'center' }}>
                Epoch {epoch}/10 — {isTraining ? 'Training...' : 'Complete!'}
                {!isTraining && losses.length > 0 && (
                  <span style={{ color: 'var(--success)', marginLeft: 8 }}>
                    Loss reduced by {((1 - losses[losses.length - 1].loss / 2.5) * 100).toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          The Complete Training Loop
        </h2>

        <div className="concept-card">
          <h3>Step-by-Step Breakdown</h3>
          <p className="desc">
            Every training loop in PyTorch follows this exact pattern. Memorize these 5 steps!
          </p>
          <CodeBlock
            code={`import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader

# ═══════════════════════════════════════════════════
# SETUP
# ═══════════════════════════════════════════════════
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

model = nn.Sequential(
    nn.Linear(784, 256),
    nn.ReLU(),
    nn.Dropout(0.2),
    nn.Linear(256, 10),
).to(device)  # Move model to GPU

criterion = nn.CrossEntropyLoss()
optimizer = optim.AdamW(model.parameters(), lr=0.001)

# ═══════════════════════════════════════════════════
# TRAINING LOOP
# ═══════════════════════════════════════════════════
num_epochs = 10

for epoch in range(num_epochs):
    model.train()  # Enable dropout, batch norm training behavior
    running_loss = 0.0
    correct = 0
    total = 0

    for batch_idx, (images, labels) in enumerate(train_loader):
        # Step 0: Move data to GPU
        images = images.view(-1, 784).to(device)  # Flatten + GPU
        labels = labels.to(device)

        # Step 1: ZERO GRADIENTS (critical! gradients accumulate by default)
        optimizer.zero_grad()

        # Step 2: FORWARD PASS (compute predictions)
        outputs = model(images)

        # Step 3: COMPUTE LOSS (how wrong are we?)
        loss = criterion(outputs, labels)

        # Step 4: BACKWARD PASS (compute gradients)
        loss.backward()

        # Step 5: UPDATE WEIGHTS (take a step in the right direction)
        optimizer.step()

        # Track metrics
        running_loss += loss.item()
        _, predicted = outputs.max(1)  # Get predicted class
        total += labels.size(0)
        correct += predicted.eq(labels).sum().item()

    # Print epoch summary
    epoch_loss = running_loss / len(train_loader)
    accuracy = 100. * correct / total
    print(f"Epoch [{epoch+1}/{num_epochs}] "
          f"Loss: {epoch_loss:.4f} | Acc: {accuracy:.2f}%")`}
            output={`Epoch [1/10] Loss: 0.4521 | Acc: 87.23%
Epoch [2/10] Loss: 0.2134 | Acc: 93.85%
Epoch [3/10] Loss: 0.1567 | Acc: 95.42%
...
Epoch [10/10] Loss: 0.0432 | Acc: 98.76%`}
            filename="training_loop.py"
          />
        </div>

        <div className="concept-card">
          <h3>The Validation Loop</h3>
          <p className="desc">
            After each training epoch, check performance on unseen data. This tells you if the model
            is actually learning or just memorizing.
          </p>
          <CodeBlock
            code={`# ═══════════════════════════════════════════════════
# VALIDATION LOOP (inside the epoch loop, after training)
# ═══════════════════════════════════════════════════
model.eval()  # Disable dropout, use running stats for batch norm

val_loss = 0.0
val_correct = 0
val_total = 0

with torch.no_grad():  # No need to track gradients during validation!
    for images, labels in val_loader:
        images = images.view(-1, 784).to(device)
        labels = labels.to(device)

        outputs = model(images)
        loss = criterion(outputs, labels)

        val_loss += loss.item()
        _, predicted = outputs.max(1)
        val_total += labels.size(0)
        val_correct += predicted.eq(labels).sum().item()

val_loss = val_loss / len(val_loader)
val_acc = 100. * val_correct / val_total
print(f"Validation — Loss: {val_loss:.4f} | Acc: {val_acc:.2f}%")

# Save model if validation improved
if val_loss < best_val_loss:
    best_val_loss = val_loss
    torch.save(model.state_dict(), 'best_model.pth')
    print("✓ Saved best model!")`}
            filename="validation.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ model.train() vs model.eval()</div>
            <p>
              <strong>model.train()</strong> — Enables dropout (randomly zeroes neurons) and batch norm uses batch statistics. Use during training.<br /><br />
              <strong>model.eval()</strong> — Disables dropout (uses all neurons) and batch norm uses running statistics. Use during validation/testing.<br /><br />
              <strong>Forgetting model.eval()</strong> before validation means dropout randomly drops neurons during eval, giving inconsistent and generally worse results. This is a very common bug!
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Saving & Loading Models</h3>
          <CodeBlock
            code={`# ═══════════════════════════════════════════════════
# SAVING — Two approaches
# ═══════════════════════════════════════════════════

# Method 1: Save state dict only (RECOMMENDED)
# Saves just the learned parameters, not the model code
torch.save(model.state_dict(), 'model_weights.pth')

# Method 2: Save everything (model + architecture)
# Quick but fragile — breaks if you rename classes/files
torch.save(model, 'entire_model.pth')

# Method 3: Save a full checkpoint (for resuming training)
torch.save({
    'epoch': epoch,
    'model_state_dict': model.state_dict(),
    'optimizer_state_dict': optimizer.state_dict(),
    'loss': loss,
    'best_val_loss': best_val_loss,
}, 'checkpoint.pth')

# ═══════════════════════════════════════════════════
# LOADING
# ═══════════════════════════════════════════════════

# Load state dict (must create model first)
model = SimpleClassifier(784, 256, 10)
model.load_state_dict(torch.load('model_weights.pth'))
model.eval()  # Set to eval mode for inference

# Resume training from checkpoint
checkpoint = torch.load('checkpoint.pth')
model.load_state_dict(checkpoint['model_state_dict'])
optimizer.load_state_dict(checkpoint['optimizer_state_dict'])
start_epoch = checkpoint['epoch']`}
            filename="save_load.py"
          />
        </div>
      </div>

      <Quiz
        question="In the training loop, what happens if you swap the order: call loss.backward() BEFORE optimizer.zero_grad()?"
        options={[
          "Nothing — the order doesn't matter",
          "Gradients from this batch are added to leftover gradients from the previous batch",
          "PyTorch throws an error",
          "The model trains faster",
        ]}
        correctIndex={1}
        explanation="Gradients accumulate by default in PyTorch. If you backward() before zero_grad(), the new gradients ADD to whatever was left from the previous batch. Then zero_grad() wipes them, and optimizer.step() does nothing useful. The correct order is: zero_grad → forward → loss → backward → step."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
