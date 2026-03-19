import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function DataLoading({ accentColor, onComplete }) {
  return (
    <div>
      <p className="lesson-intro">
        PyTorch's <code>Dataset</code> and <code>DataLoader</code> handle the boring but critical job
        of loading, transforming, and batching your data efficiently. They can parallelize loading,
        shuffle data, and apply transformations on-the-fly.
      </p>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Dataset — Where Your Data Lives
        </h2>

        <div className="concept-card">
          <h3>Built-in Datasets (Quick Start)</h3>
          <CodeBlock
            code={`import torch
from torchvision import datasets, transforms
from torch.utils.data import DataLoader

# torchvision has tons of ready-to-use datasets
# This downloads MNIST (handwritten digits) automatically!
transform = transforms.Compose([
    transforms.ToTensor(),                    # Convert PIL Image → Tensor
    transforms.Normalize((0.1307,), (0.3081,))  # Normalize with dataset mean/std
])

train_dataset = datasets.MNIST(
    root='./data',       # Where to store downloaded files
    train=True,          # Training set (60,000 images)
    download=True,       # Download if not found
    transform=transform  # Apply transforms on-the-fly
)

test_dataset = datasets.MNIST(
    root='./data',
    train=False,         # Test set (10,000 images)
    download=True,
    transform=transform
)

print(f"Training samples: {len(train_dataset)}")
print(f"Test samples: {len(test_dataset)}")
print(f"Image shape: {train_dataset[0][0].shape}")
print(f"Label: {train_dataset[0][1]}")`}
            output={`Training samples: 60000
Test samples: 10000
Image shape: torch.Size([1, 28, 28])
Label: 5`}
            filename="builtin_datasets.py"
          />
        </div>

        <div className="concept-card">
          <h3>Custom Dataset — For YOUR Data</h3>
          <p className="desc">
            When you have your own data (CSV files, custom images, etc.), create a custom Dataset
            by implementing just 3 methods.
          </p>
          <CodeBlock
            code={`from torch.utils.data import Dataset
import pandas as pd

class HousePriceDataset(Dataset):
    """Custom dataset for house price prediction."""

    def __init__(self, csv_file):
        # __init__: Load/prepare your data ONCE
        self.data = pd.read_csv(csv_file)
        self.features = torch.tensor(
            self.data[['sqft', 'bedrooms', 'bathrooms', 'age']].values,
            dtype=torch.float32
        )
        self.labels = torch.tensor(
            self.data['price'].values,
            dtype=torch.float32
        )

    def __len__(self):
        # __len__: Return total number of samples
        # DataLoader needs this to know dataset size
        return len(self.data)

    def __getitem__(self, idx):
        # __getitem__: Return ONE sample (features, label) at index idx
        # DataLoader calls this to build batches
        return self.features[idx], self.labels[idx]

# Usage:
# dataset = HousePriceDataset('houses.csv')
# print(f"Dataset has {len(dataset)} houses")
# features, price = dataset[0]  # Get first house`}
            filename="custom_dataset.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 Real-World Example</div>
            <p>
              In a medical imaging project, you'd write a custom Dataset that: loads X-ray images from folders,
              reads diagnosis labels from a CSV, applies data augmentation (random flips, rotations),
              and resizes images to a standard size. The dataset handles all this per-sample — the DataLoader
              handles batching and parallelism.
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          DataLoader — Efficient Batching
        </h2>

        <div className="concept-card">
          <h3>DataLoader Does the Heavy Lifting</h3>
          <CodeBlock
            code={`from torch.utils.data import DataLoader

# DataLoader wraps a Dataset and provides:
# - Batching (group samples together)
# - Shuffling (randomize order each epoch)
# - Parallel loading (multiple CPU workers)
# - Pinned memory (faster GPU transfer)

train_loader = DataLoader(
    dataset=train_dataset,
    batch_size=64,          # Process 64 samples at a time
    shuffle=True,           # Randomize order each epoch (IMPORTANT for training!)
    num_workers=4,          # Load data in parallel with 4 CPU processes
    pin_memory=True,        # Speed up CPU→GPU transfer
    drop_last=True,         # Drop incomplete last batch (if dataset not divisible)
)

test_loader = DataLoader(
    dataset=test_dataset,
    batch_size=256,          # Can use larger batch for eval (no gradients stored)
    shuffle=False,           # Don't shuffle test data (want reproducible results)
    num_workers=4,
)

# Iterate through batches
for batch_idx, (images, labels) in enumerate(train_loader):
    print(f"Batch {batch_idx}: images={images.shape}, labels={labels.shape}")
    if batch_idx >= 2:
        break  # Just show first 3 batches`}
            output={`Batch 0: images=torch.Size([64, 1, 28, 28]), labels=torch.Size([64])
Batch 1: images=torch.Size([64, 1, 28, 28]), labels=torch.Size([64])
Batch 2: images=torch.Size([64, 1, 28, 28]), labels=torch.Size([64])`}
            filename="dataloader.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ Key DataLoader Parameters</div>
            <p>
              <strong>shuffle=True</strong> — ALWAYS for training (prevents the model from memorizing order). NEVER for evaluation.<br /><br />
              <strong>num_workers</strong> — Number of parallel data loading processes. Try 4-8 on most machines. Set to 0 for debugging (easier to trace errors).<br /><br />
              <strong>pin_memory=True</strong> — Pre-allocates memory for faster GPU transfer. Use when training on GPU.<br /><br />
              <strong>batch_size</strong> — Larger = faster training + more GPU memory. Typical: 32-256 for images, 8-64 for NLP. Find the largest that fits in GPU memory.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>Data Transforms & Augmentation</h3>
          <CodeBlock
            code={`from torchvision import transforms

# Training transforms — include augmentation to prevent overfitting
train_transform = transforms.Compose([
    transforms.RandomResizedCrop(224),      # Random crop + resize
    transforms.RandomHorizontalFlip(),       # 50% chance horizontal flip
    transforms.RandomRotation(15),           # Random rotation ±15°
    transforms.ColorJitter(brightness=0.2),  # Random brightness change
    transforms.ToTensor(),                    # PIL → Tensor (also scales to [0,1])
    transforms.Normalize(                     # Normalize with ImageNet stats
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    ),
])

# Validation/test transforms — NO augmentation! Just resize + normalize
test_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    ),
])`}
            filename="transforms.py"
          />

          <div className="why-box">
            <div className="label">🤔 Why augment training data but not test data?</div>
            <p>
              Augmentation artificially increases your dataset diversity — a horizontally flipped cat
              is still a cat, but looks different enough to teach the model robustness. But during testing,
              you want consistent, deterministic results. If you augmented test data, scores would vary
              each run (a flipped image might get a different prediction than the original).
            </p>
          </div>
        </div>
      </div>

      <Quiz
        question="Your training loss is decreasing but validation loss starts increasing after epoch 5. What should you try FIRST?"
        options={[
          "Increase the learning rate",
          "Add more layers to the model",
          "Add data augmentation and dropout",
          "Remove the validation set",
        ]}
        correctIndex={2}
        explanation="This is classic overfitting — the model memorizes training data but doesn't generalize. Data augmentation increases effective dataset size (more variety), and dropout forces the network to be robust by randomly disabling neurons. Both are primary defenses against overfitting."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
