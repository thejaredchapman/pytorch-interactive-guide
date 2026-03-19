import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function TransferLearning({ accentColor, onComplete }) {
  return (
    <div>
      <p className="lesson-intro">
        <strong>Transfer learning</strong> means taking a model trained on a huge dataset (like ImageNet with 14 million images)
        and adapting it to your specific task. Instead of training from scratch (days on expensive GPUs), you get
        a head start — often achieving great results with just hundreds of examples and minutes of training.
      </p>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Why Transfer Learning Works
        </h2>

        <div className="concept-card">
          <h3>Standing on the Shoulders of Giants</h3>
          <p className="desc">
            A model trained on ImageNet already knows how to detect edges, textures, shapes, and objects.
            These features are <strong>universal</strong> — useful for almost any vision task. You just need to
            teach the last layer what YOUR specific classes look like.
          </p>

          <div className="real-world-box">
            <div className="label">🌍 Real-World Analogy</div>
            <p>
              It's like hiring a professional photographer (pretrained model) to identify birds. They already
              know about lighting, composition, and animal shapes. You just need to show them a few examples
              of each bird species. Much faster than teaching a baby what a camera is first!
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Two Approaches
        </h2>

        <div className="concept-card">
          <h3 style={{ color: '#4DABF7' }}>Approach 1: Feature Extraction (Freeze Everything)</h3>
          <p className="desc">Freeze all pretrained layers, only train the new final layer. Fast, works with small datasets.</p>
          <CodeBlock
            code={`import torch
import torch.nn as nn
from torchvision import models

# Load a pretrained ResNet-18 (trained on 1.2M ImageNet images)
model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)

# FREEZE all parameters — don't update them during training
for param in model.parameters():
    param.requires_grad = False

# REPLACE the final layer for YOUR task
# ResNet's fc layer: Linear(512, 1000) → we need 1000 ImageNet classes? No!
# Replace with our custom layer for our number of classes
num_classes = 5  # e.g., 5 types of flowers
model.fc = nn.Sequential(
    nn.Linear(512, 128),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(128, num_classes),
)
# The new layers automatically have requires_grad=True

# Only optimize the new layers (the rest are frozen)
optimizer = torch.optim.Adam(model.fc.parameters(), lr=0.001)

# Count parameters
total = sum(p.numel() for p in model.parameters())
trainable = sum(p.numel() for p in model.parameters() if p.requires_grad)
print(f"Total params:     {total:,}")
print(f"Trainable params: {trainable:,}")
print(f"Frozen params:    {total - trainable:,}")`}
            output={`Total params:     11,242,693
Trainable params: 66,309
Frozen params:    11,176,384`}
            filename="feature_extraction.py"
          />
        </div>

        <div className="concept-card">
          <h3 style={{ color: '#69DB7C' }}>Approach 2: Fine-Tuning (Unfreeze Some/All Layers)</h3>
          <p className="desc">Start with feature extraction, then unfreeze some layers for further training. Better results but needs more data.</p>
          <CodeBlock
            code={`# Fine-tuning: First train the head, then unfreeze backbone layers
model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)

# Replace final layer
model.fc = nn.Sequential(
    nn.Linear(512, 128),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(128, num_classes),
)

# Strategy: Different learning rates for different parts!
# Pretrained layers get a SMALL lr (don't break what's learned)
# New layers get a LARGER lr (learn fast from scratch)
optimizer = torch.optim.Adam([
    {'params': model.layer3.parameters(), 'lr': 1e-5},  # Pretrained: tiny lr
    {'params': model.layer4.parameters(), 'lr': 1e-5},  # Pretrained: tiny lr
    {'params': model.fc.parameters(),     'lr': 1e-3},  # New head: normal lr
])

# Typical fine-tuning recipe:
# 1. Freeze backbone, train head for 5 epochs
# 2. Unfreeze last few layers, train with low lr for 10 more epochs
# 3. Optionally unfreeze everything with very low lr for final polish`}
            filename="fine_tuning.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ Feature Extraction vs Fine-Tuning</div>
            <p>
              <strong>Feature Extraction (frozen)</strong><br />
              • Small dataset (100-1000 samples)<br />
              • Fast training (minutes)<br />
              • Less risk of overfitting<br />
              • Good enough for most prototypes<br /><br />
              <strong>Fine-Tuning (unfrozen)</strong><br />
              • Medium-large dataset (1000+ samples)<br />
              • Slower training, better results<br />
              • Use lower learning rate for pretrained layers<br />
              • Production quality models
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Complete Transfer Learning Pipeline
        </h2>

        <div className="concept-card">
          <h3>End-to-End Example: Dog Breed Classifier</h3>
          <CodeBlock
            code={`import torch
import torch.nn as nn
from torchvision import models, transforms, datasets
from torch.utils.data import DataLoader

# ═══════════════════════════════════════════════════
# 1. DATA TRANSFORMS
# ═══════════════════════════════════════════════════
# ImageNet models expect 224×224 images normalized with specific stats
train_transform = transforms.Compose([
    transforms.RandomResizedCrop(224),
    transforms.RandomHorizontalFlip(),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

val_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

# ═══════════════════════════════════════════════════
# 2. DATASETS (folder structure: train/classA/, train/classB/, etc.)
# ═══════════════════════════════════════════════════
train_data = datasets.ImageFolder('data/train', transform=train_transform)
val_data = datasets.ImageFolder('data/val', transform=val_transform)
train_loader = DataLoader(train_data, batch_size=32, shuffle=True, num_workers=4)
val_loader = DataLoader(val_data, batch_size=64, shuffle=False, num_workers=4)
num_classes = len(train_data.classes)

# ═══════════════════════════════════════════════════
# 3. MODEL
# ═══════════════════════════════════════════════════
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.DEFAULT)

# Freeze backbone
for param in model.features.parameters():
    param.requires_grad = False

# Replace classifier
model.classifier = nn.Sequential(
    nn.Dropout(0.2),
    nn.Linear(1280, num_classes),
)
model = model.to(device)

# ═══════════════════════════════════════════════════
# 4. TRAIN
# ═══════════════════════════════════════════════════
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.classifier.parameters(), lr=0.001)
scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=7, gamma=0.1)

best_acc = 0
for epoch in range(15):
    model.train()
    for images, labels in train_loader:
        images, labels = images.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
    scheduler.step()

    # Validate
    model.eval()
    correct = total = 0
    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            _, predicted = outputs.max(1)
            total += labels.size(0)
            correct += predicted.eq(labels).sum().item()
    acc = 100. * correct / total
    print(f"Epoch {epoch+1}: Val Acc = {acc:.2f}%")
    if acc > best_acc:
        best_acc = acc
        torch.save(model.state_dict(), 'best_dog_classifier.pth')`}
            output={`Epoch 1: Val Acc = 82.34%
Epoch 2: Val Acc = 89.12%
Epoch 3: Val Acc = 91.56%
...
Epoch 15: Val Acc = 95.23%`}
            filename="full_pipeline.py"
          />
        </div>
      </div>

      <Quiz
        question="You have only 200 images per class and a pretrained model. Which approach should you try first?"
        options={[
          "Train from scratch — pretrained features might not apply",
          "Feature extraction (freeze backbone) — safest with small data",
          "Fine-tune all layers with high learning rate",
          "Use GAN to generate more data first",
        ]}
        correctIndex={1}
        explanation="With only 200 images per class, fine-tuning risks overfitting — the model might memorize your small dataset. Feature extraction (frozen backbone) is the safest: the pretrained features are almost certainly useful, and you only train a tiny classifier head. If results are good but not great, then try carefully unfreezing the last 1-2 layers."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
