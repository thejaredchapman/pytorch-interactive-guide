import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

export default function RealWorldProjects({ accentColor, onComplete }) {
  const [activeProject, setActiveProject] = useState('sentiment')

  const projects = [
    { id: 'sentiment', title: 'Sentiment Analysis', icon: '💬', color: '#4DABF7' },
    { id: 'image', title: 'Image Classifier', icon: '🖼️', color: '#69DB7C' },
    { id: 'timeseries', title: 'Time Series Forecast', icon: '📈', color: '#FFA94D' },
    { id: 'recommender', title: 'Recommender System', icon: '🎯', color: '#DA77F2' },
  ]

  return (
    <div>
      <p className="lesson-intro">
        Time to put it all together! Here are 4 complete real-world projects that show you how
        every concept connects. Each is a production-ready pattern you can adapt.
      </p>

      <div className="tab-bar">
        {projects.map(p => (
          <button
            key={p.id}
            className={`tab-btn ${activeProject === p.id ? 'active' : ''}`}
            style={activeProject === p.id ? { background: p.color } : {}}
            onClick={() => setActiveProject(p.id)}
          >
            {p.icon} {p.title}
          </button>
        ))}
      </div>

      {activeProject === 'sentiment' && (
        <div className="section">
          <div className="concept-card">
            <h3>Project: Twitter Sentiment Analysis</h3>
            <p className="desc">
              Classify tweets as Positive, Negative, or Neutral. Uses embeddings + LSTM.
              <strong> Concepts used:</strong> Embedding, LSTM, DataLoader, Training Loop, CrossEntropyLoss.
            </p>
            <CodeBlock
              code={`import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from collections import Counter

# ═══════════════════════════════════════════════════
# STEP 1: Dataset
# ═══════════════════════════════════════════════════
class TweetDataset(Dataset):
    def __init__(self, tweets, labels, vocab, max_len=50):
        self.labels = labels
        self.max_len = max_len
        self.encoded = []
        for tweet in tweets:
            tokens = tweet.lower().split()
            ids = [vocab.get(t, vocab['<UNK>']) for t in tokens]
            # Pad or truncate to max_len
            ids = ids[:max_len] + [vocab['<PAD>']] * max(0, max_len - len(ids))
            self.encoded.append(ids)

    def __len__(self):
        return len(self.labels)

    def __getitem__(self, idx):
        return (torch.tensor(self.encoded[idx], dtype=torch.long),
                torch.tensor(self.labels[idx], dtype=torch.long))

# ═══════════════════════════════════════════════════
# STEP 2: Model
# ═══════════════════════════════════════════════════
class SentimentLSTM(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, hidden_dim=256, num_classes=3):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden_dim, num_layers=2,
                            batch_first=True, dropout=0.3, bidirectional=True)
        self.classifier = nn.Sequential(
            nn.Linear(hidden_dim * 2, 64),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(64, num_classes),
        )

    def forward(self, x):
        embedded = self.embedding(x)
        output, (hn, cn) = self.lstm(embedded)
        # Concatenate final forward and backward hidden states
        hidden = torch.cat([hn[-2], hn[-1]], dim=1)
        return self.classifier(hidden)

# ═══════════════════════════════════════════════════
# STEP 3: Training
# ═══════════════════════════════════════════════════
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = SentimentLSTM(vocab_size=10000).to(device)
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=0.001)

for epoch in range(10):
    model.train()
    total_loss = 0
    for tokens, labels in train_loader:
        tokens, labels = tokens.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(tokens)
        loss = criterion(outputs, labels)
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
        optimizer.step()
        total_loss += loss.item()
    print(f"Epoch {epoch+1}: Loss = {total_loss / len(train_loader):.4f}")

# ═══════════════════════════════════════════════════
# STEP 4: Inference
# ═══════════════════════════════════════════════════
def predict_sentiment(text, model, vocab):
    model.eval()
    tokens = text.lower().split()
    ids = [vocab.get(t, vocab['<UNK>']) for t in tokens]
    ids = ids[:50] + [0] * max(0, 50 - len(ids))
    x = torch.tensor([ids]).to(device)
    with torch.no_grad():
        output = model(x)
        pred = output.argmax(dim=1).item()
    labels = ['Negative', 'Neutral', 'Positive']
    return labels[pred]

# predict_sentiment("This movie was absolutely fantastic!", model, vocab)
# → "Positive"`}
              filename="sentiment_project.py"
            />

            <div className="callout tip">
              <span className="callout-icon">💡</span>
              <div className="callout-content">
                <h4>Pro Tips</h4>
                <p>
                  <code>clip_grad_norm_</code> prevents exploding gradients in RNNs — essential!
                  For production, use a pretrained model like BERT instead of training embeddings from scratch.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeProject === 'image' && (
        <div className="section">
          <div className="concept-card">
            <h3>Project: Medical Image Classification</h3>
            <p className="desc">
              Classify chest X-rays as Normal or Pneumonia using transfer learning.
              <strong> Concepts used:</strong> Transfer Learning, Data Augmentation, CNN, LR Scheduling.
            </p>
            <CodeBlock
              code={`import torch
import torch.nn as nn
from torchvision import models, transforms, datasets
from torch.utils.data import DataLoader

# ═══════════════════════════════════════════════════
# DATA — Aggressive augmentation for medical imaging
# ═══════════════════════════════════════════════════
train_transform = transforms.Compose([
    transforms.RandomResizedCrop(224, scale=(0.8, 1.0)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(10),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

# Folder structure: data/train/normal/, data/train/pneumonia/
train_data = datasets.ImageFolder('data/train', transform=train_transform)
train_loader = DataLoader(train_data, batch_size=32, shuffle=True, num_workers=4)

# ═══════════════════════════════════════════════════
# MODEL — EfficientNet with custom head
# ═══════════════════════════════════════════════════
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.DEFAULT)

# Freeze backbone
for param in model.features.parameters():
    param.requires_grad = False

# Binary classification head
model.classifier = nn.Sequential(
    nn.Dropout(0.3),
    nn.Linear(1280, 1),  # Single output for binary
)
model = model.to(device)

# ═══════════════════════════════════════════════════
# TRAINING — Binary classification with class weighting
# ═══════════════════════════════════════════════════
# Handle class imbalance (usually more normal than pneumonia)
class_counts = [len([x for x in train_data.targets if x == i]) for i in range(2)]
weights = torch.tensor([1.0 / c for c in class_counts]).to(device)
criterion = nn.BCEWithLogitsLoss(pos_weight=weights[1] / weights[0])
optimizer = torch.optim.AdamW(model.classifier.parameters(), lr=0.001)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=20)

for epoch in range(20):
    model.train()
    for images, labels in train_loader:
        images = images.to(device)
        labels = labels.float().unsqueeze(1).to(device)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
    scheduler.step()
    print(f"Epoch {epoch+1}: Complete")`}
              filename="medical_image.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 Why This Matters</div>
              <p>
                Models like this are deployed in hospitals where radiologists are scarce.
                A model can screen X-rays and flag potential pneumonia cases for doctor review,
                reducing diagnostic delays from days to minutes.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeProject === 'timeseries' && (
        <div className="section">
          <div className="concept-card">
            <h3>Project: Stock Price Prediction</h3>
            <p className="desc">
              Predict next-day stock prices using historical data. Uses LSTM with sliding windows.
              <strong> Concepts used:</strong> Custom Dataset, LSTM, MSELoss, Feature Scaling.
            </p>
            <CodeBlock
              code={`import torch
import torch.nn as nn
import numpy as np
from torch.utils.data import Dataset, DataLoader

# ═══════════════════════════════════════════════════
# DATASET — Sliding window approach
# ═══════════════════════════════════════════════════
class StockDataset(Dataset):
    def __init__(self, prices, window_size=30):
        self.X, self.y = [], []
        # Normalize prices (important for neural nets!)
        self.mean = prices.mean()
        self.std = prices.std()
        prices = (prices - self.mean) / self.std

        for i in range(len(prices) - window_size):
            self.X.append(prices[i:i + window_size])
            self.y.append(prices[i + window_size])

        self.X = torch.tensor(np.array(self.X), dtype=torch.float32).unsqueeze(-1)
        self.y = torch.tensor(np.array(self.y), dtype=torch.float32)

    def __len__(self):
        return len(self.y)

    def __getitem__(self, idx):
        return self.X[idx], self.y[idx]

# ═══════════════════════════════════════════════════
# MODEL
# ═══════════════════════════════════════════════════
class StockPredictor(nn.Module):
    def __init__(self, input_size=1, hidden_size=64, num_layers=2):
        super().__init__()
        self.lstm = nn.LSTM(input_size, hidden_size, num_layers,
                            batch_first=True, dropout=0.2)
        self.regressor = nn.Sequential(
            nn.Linear(hidden_size, 32),
            nn.ReLU(),
            nn.Linear(32, 1),
        )

    def forward(self, x):
        output, (hn, cn) = self.lstm(x)
        last_hidden = output[:, -1, :]
        return self.regressor(last_hidden).squeeze()

# ═══════════════════════════════════════════════════
# TRAIN
# ═══════════════════════════════════════════════════
# prices = np.array([...])  # Your historical price data
model = StockPredictor().to(device)
criterion = nn.MSELoss()  # Regression → MSE
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)

for epoch in range(50):
    model.train()
    for X_batch, y_batch in train_loader:
        X_batch, y_batch = X_batch.to(device), y_batch.to(device)
        optimizer.zero_grad()
        predictions = model(X_batch)
        loss = criterion(predictions, y_batch)
        loss.backward()
        optimizer.step()

# Denormalize predictions: pred_price = pred * std + mean`}
              filename="stock_prediction.py"
            />

            <div className="callout warning">
              <span className="callout-icon">⚠️</span>
              <div className="callout-content">
                <h4>Disclaimer</h4>
                <p>
                  Stock prediction is incredibly hard! This model teaches LSTM concepts, but real
                  financial models need many more features (volume, news sentiment, macro indicators),
                  proper backtesting, and should never be used as sole trading advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeProject === 'recommender' && (
        <div className="section">
          <div className="concept-card">
            <h3>Project: Movie Recommender System</h3>
            <p className="desc">
              Predict user ratings using collaborative filtering with embeddings.
              <strong> Concepts used:</strong> Embeddings, Matrix Factorization, Custom Model.
            </p>
            <CodeBlock
              code={`import torch
import torch.nn as nn

# ═══════════════════════════════════════════════════
# MODEL — Neural Collaborative Filtering
# ═══════════════════════════════════════════════════
class MovieRecommender(nn.Module):
    def __init__(self, num_users, num_movies, embed_dim=64):
        super().__init__()
        # Learn a vector representation for each user and movie
        self.user_embedding = nn.Embedding(num_users, embed_dim)
        self.movie_embedding = nn.Embedding(num_movies, embed_dim)

        # Bias terms (some users rate higher, some movies are better)
        self.user_bias = nn.Embedding(num_users, 1)
        self.movie_bias = nn.Embedding(num_movies, 1)

        # Neural component for learning complex interactions
        self.mlp = nn.Sequential(
            nn.Linear(embed_dim * 2, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Linear(64, 1),
        )
        self.global_bias = nn.Parameter(torch.tensor(3.5))  # Average rating

    def forward(self, user_ids, movie_ids):
        user_vec = self.user_embedding(user_ids)     # [batch, embed_dim]
        movie_vec = self.movie_embedding(movie_ids)  # [batch, embed_dim]

        # Dot product (classic matrix factorization)
        dot = (user_vec * movie_vec).sum(dim=1, keepdim=True)

        # Neural interaction
        combined = torch.cat([user_vec, movie_vec], dim=1)
        neural = self.mlp(combined)

        # Combine all signals
        u_bias = self.user_bias(user_ids)
        m_bias = self.movie_bias(movie_ids)

        rating = self.global_bias + u_bias + m_bias + dot + neural
        return rating.squeeze().clamp(1, 5)  # Keep ratings in [1, 5]

# ═══════════════════════════════════════════════════
# TRAIN
# ═══════════════════════════════════════════════════
model = MovieRecommender(num_users=10000, num_movies=5000).to(device)
criterion = nn.MSELoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=0.001, weight_decay=1e-5)

for epoch in range(20):
    model.train()
    for user_ids, movie_ids, ratings in train_loader:
        user_ids = user_ids.to(device)
        movie_ids = movie_ids.to(device)
        ratings = ratings.float().to(device)

        optimizer.zero_grad()
        predictions = model(user_ids, movie_ids)
        loss = criterion(predictions, ratings)
        loss.backward()
        optimizer.step()

# ═══════════════════════════════════════════════════
# RECOMMEND
# ═══════════════════════════════════════════════════
def recommend_movies(user_id, model, num_movies=5000, top_k=10):
    model.eval()
    with torch.no_grad():
        user = torch.tensor([user_id] * num_movies).to(device)
        movies = torch.arange(num_movies).to(device)
        scores = model(user, movies)
        top_indices = scores.argsort(descending=True)[:top_k]
        return top_indices.cpu().tolist()`}
              filename="recommender.py"
            />

            <div className="real-world-box">
              <div className="label">🌍 How Netflix/Spotify Use This</div>
              <p>
                Netflix's recommendation engine uses similar embedding-based models. Each user and each movie
                gets a vector. Users with similar vectors have similar tastes. Movies with similar vectors
                appeal to similar audiences. The model learns these vectors from billions of ratings.
              </p>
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
