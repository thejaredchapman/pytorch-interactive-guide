import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CodeBlock from '../components/CodeBlock'
import { generateProjectsPdf } from '../components/PdfExport'

const projects = [
  {
    num: 1, title: 'Handwritten Digit Classifier', domain: 'Computer Vision', diff: 'Beginner', color: '#FF6B6B',
    desc: 'Build a CNN that classifies handwritten digits (0-9) with 99%+ accuracy. The "Hello World" of deep learning.',
    concepts: ['Conv2d', 'MaxPool2d', 'ReLU', 'CrossEntropyLoss', 'DataLoader', 'Training Loop'],
    realWorld: 'Postal services read ZIP codes, banks process handwritten checks, forms are digitized automatically.',
    steps: [
      { title: 'Setup & Data', detail: 'Load MNIST with torchvision. transforms.ToTensor() + Normalize. DataLoader batch_size=64, shuffle=True.' },
      { title: 'Explore Data', detail: 'Images are [1, 28, 28] grayscale. Visualize samples. Check class balance.' },
      { title: 'Build CNN', detail: 'Conv2d(1,32,3) → ReLU → MaxPool → Conv2d(32,64,3) → ReLU → MaxPool → Flatten → Linear(64*7*7, 128) → ReLU → Dropout → Linear(128, 10).' },
      { title: 'Loss & Optimizer', detail: 'CrossEntropyLoss + SGD(lr=0.01, momentum=0.9). Move model to GPU.' },
      { title: 'Training Loop', detail: 'model.train(), zero_grad → forward → loss → backward → step. Track loss & accuracy.' },
      { title: 'Validation', detail: 'model.eval() + no_grad(). Save best model on val_accuracy improvement.' },
      { title: 'Evaluation', detail: 'Test accuracy, confusion matrix, visualize misclassified examples.' },
      { title: 'Experiment', detail: 'Add BatchNorm, try Adam vs SGD, add RandomRotation augmentation. Compare results.' },
    ],
    code: `class DigitCNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(1, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        )
        self.classifier = nn.Sequential(
            nn.Flatten(), nn.Linear(64*7*7, 128),
            nn.ReLU(), nn.Dropout(0.25), nn.Linear(128, 10),
        )
    def forward(self, x):
        return self.classifier(self.features(x))`,
  },
  {
    num: 2, title: 'Sentiment Analysis (IMDB)', domain: 'NLP', diff: 'Beginner', color: '#FFA94D',
    desc: 'Classify movie reviews as positive/negative using LSTM. Learn text preprocessing, embeddings, and sequential models.',
    concepts: ['nn.Embedding', 'LSTM', 'BCEWithLogitsLoss', 'Vocabulary building', 'Gradient clipping'],
    realWorld: 'Amazon reviews, Twitter brand monitoring, customer support ticket routing, social media trend detection.',
    steps: [
      { title: 'Data Prep', detail: 'Tokenize IMDB reviews. Build vocab from top 10K words. Map words → integer IDs.' },
      { title: 'Padding', detail: 'Pad sequences to max_length=256. Custom Dataset returning (token_ids, label).' },
      { title: 'Build Model', detail: 'Embedding(10000, 128) → LSTM(128, 256, layers=2, bidirectional=True) → Linear(512, 1).' },
      { title: 'Train', detail: 'BCEWithLogitsLoss, AdamW lr=0.001. clip_grad_norm_(max_norm=1.0). 5-10 epochs.' },
      { title: 'Evaluate', detail: 'Binary accuracy. Print confidently wrong predictions (sarcasm, mixed reviews).' },
      { title: 'Improve', detail: 'Try pretrained GloVe embeddings. Compare bidirectional vs unidirectional. Expect ~89%.' },
      { title: 'Error Analysis', detail: 'Analyze failure modes: sarcasm, double negatives, very short reviews.' },
      { title: 'Deploy', detail: 'Write predict(text) function that tokenizes, converts to tensor, outputs sentiment + confidence.' },
    ],
    code: `class SentimentLSTM(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, hidden=256):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden, num_layers=2,
                           batch_first=True, dropout=0.3, bidirectional=True)
        self.fc = nn.Linear(hidden * 2, 1)
    def forward(self, x):
        _, (hn, _) = self.lstm(self.embed(x))
        return self.fc(torch.cat([hn[-2], hn[-1]], dim=1)).squeeze()`,
  },
  {
    num: 3, title: 'House Price Prediction', domain: 'Tabular Data', diff: 'Beginner', color: '#FFD43B',
    desc: 'Predict house prices from features using a fully-connected network. Learn regression, feature engineering, and normalization.',
    concepts: ['nn.Linear', 'MSELoss', 'Feature scaling', 'Train/Val/Test split', 'R² metric'],
    realWorld: 'Zillow Zestimate, bank mortgage valuations, insurance property assessment, real estate investment analysis.',
    steps: [
      { title: 'Load Data', detail: 'Use California Housing or Kaggle dataset. Explore with df.describe(), df.corr().' },
      { title: 'Feature Engineering', detail: 'Fill missing values (median). One-hot encode categoricals. StandardScaler for numerics.' },
      { title: 'Dataset', detail: 'Custom Dataset → (features_tensor, price_tensor). 80/10/10 split.' },
      { title: 'Build Model', detail: 'Linear(N, 256) → ReLU → Dropout → Linear(256, 128) → ReLU → Linear(128, 1). No output activation.' },
      { title: 'Train', detail: 'MSELoss, AdamW lr=0.001. ReduceLROnPlateau scheduler. Early stopping.' },
      { title: 'Evaluate', detail: 'RMSE, MAE, R² on test set. Plot predicted vs actual (should follow diagonal).' },
      { title: 'Residual Analysis', detail: 'Plot residuals. Check for patterns (model missing something) vs random scatter (good).' },
      { title: 'Feature Importance', detail: 'Gradient-based: |∂output/∂feature| tells you which features matter most.' },
    ],
    code: `model = nn.Sequential(
    nn.Linear(num_features, 256), nn.ReLU(), nn.Dropout(0.2),
    nn.Linear(256, 128), nn.ReLU(), nn.Dropout(0.2),
    nn.Linear(128, 64), nn.ReLU(),
    nn.Linear(64, 1),  # No activation — regression!
)`,
  },
  {
    num: 4, title: 'Image Style Transfer', domain: 'Generative Vision', diff: 'Intermediate', color: '#69DB7C',
    desc: 'Transfer Van Gogh\'s painting style onto your photos. Learn how CNNs separate content from style.',
    concepts: ['VGG19 features', 'Gram matrix', 'Content vs Style loss', 'Image optimization', 'LBFGS optimizer'],
    realWorld: 'Prisma app, Instagram art filters, DeepArt, creative AI tools, video stylization for films.',
    steps: [
      { title: 'Load VGG19', detail: 'vgg19(pretrained=True).features. Freeze all params. Extract from conv1_1 through conv5_1.' },
      { title: 'Load Images', detail: 'Content image (your photo) + Style image (painting). Resize to 512×512, normalize.' },
      { title: 'Gram Matrix', detail: 'gram(F) = F.view(C,-1) @ F.view(C,-1).T / (C*H*W). Captures texture correlations.' },
      { title: 'Define Losses', detail: 'Content: MSE at conv4_2. Style: MSE of Gram matrices at multiple layers.' },
      { title: 'Optimize Pixels', detail: 'Start from content image copy (requires_grad=True). LBFGS optimizer, 300-500 steps.' },
      { title: 'Tune Weights', detail: 'alpha=1, beta=1e6 for strong style. Reduce beta for subtlety.' },
      { title: 'Multi-Style', detail: 'Average Gram matrices from multiple style images for unique blends.' },
      { title: 'Feed-Forward', detail: 'Train a network to apply style instantly (not per-image optimization). Real-time!' },
    ],
    code: `def gram_matrix(features):
    B, C, H, W = features.size()
    F = features.view(B, C, -1)
    return torch.bmm(F, F.transpose(1, 2)) / (C * H * W)

generated = content_img.clone().requires_grad_(True)
optimizer = optim.LBFGS([generated])`,
  },
  {
    num: 5, title: 'Music Genre Classifier', domain: 'Audio Processing', diff: 'Intermediate', color: '#38D9A9',
    desc: 'Classify music into genres using mel spectrograms + CNN. Learn audio feature extraction and signal processing.',
    concepts: ['torchaudio', 'MelSpectrogram', 'Conv2d on audio', 'Audio augmentation', 'Time/Freq masking'],
    realWorld: 'Spotify auto-tagging, Shazam, Apple Music playlists, podcast categorization, environmental sound detection.',
    steps: [
      { title: 'Load Audio', detail: 'GTZAN dataset (1000 tracks, 10 genres). torchaudio.load(), resample to 22050 Hz.' },
      { title: 'Mel Spectrogram', detail: 'MelSpectrogram(n_mels=128, n_fft=2048, hop=512) + AmplitudeToDB. Turns audio into "images".' },
      { title: 'Split Clips', detail: '30s tracks → 3s clips (10× more data). Each spectrogram: [1, 128, 130].' },
      { title: 'Build CNN', detail: 'Treat spectrograms as images. Conv→BN→ReLU→Pool ×3 → AdaptiveAvgPool → Linear(128, 10).' },
      { title: 'Augment', detail: 'Time masking + frequency masking + random gain. Dramatically helps generalization.' },
      { title: 'Train', detail: 'CrossEntropyLoss, AdamW, cosine annealing. 50 epochs. Expect 75-85% on 10 genres.' },
      { title: 'Analyze', detail: 'Confusion matrix: which genres get confused? Rock vs metal? Classical vs jazz?' },
      { title: 'Real-Time', detail: 'Record from mic → mel spectrogram → classify. Predict genre every 3 seconds.' },
    ],
    code: `mel = torchaudio.transforms.MelSpectrogram(
    sample_rate=22050, n_mels=128, n_fft=2048, hop_length=512)
db = torchaudio.transforms.AmplitudeToDB()

waveform, sr = torchaudio.load("song.wav")
spec = db(mel(waveform))  # [1, 128, T] — treat as image!`,
  },
  {
    num: 6, title: 'Chest X-Ray Pneumonia Detector', domain: 'Medical Imaging', diff: 'Intermediate', color: '#4DABF7',
    desc: 'Detect pneumonia from chest X-rays using transfer learning. Learn medical AI best practices and interpretability.',
    concepts: ['EfficientNet transfer learning', 'Class imbalance', 'BCEWithLogitsLoss', 'Grad-CAM', 'Precision/Recall/F1'],
    realWorld: 'Hospital AI screening tools, radiology assistants, CheXNet (Stanford), remote diagnostics in underserved areas.',
    steps: [
      { title: 'Dataset', detail: '5,863 X-rays: Normal vs Pneumonia. Note 3:1 class imbalance. Train/val/test split.' },
      { title: 'Augmentation', detail: 'Flip, rotate ±15°, brightness jitter. NO vertical flip (anatomy is oriented).' },
      { title: 'Transfer Learn', detail: 'EfficientNet-B0 pretrained. Freeze backbone. New head: Dropout(0.3) → Linear(1280, 1).' },
      { title: 'Handle Imbalance', detail: 'Weighted loss (pos_weight), weighted sampler, or oversampling. Try all three.' },
      { title: 'Train Head', detail: '5 epochs, BCE loss, AdamW lr=0.001. Quick ~90% accuracy.' },
      { title: 'Fine-Tune', detail: 'Unfreeze last 2 blocks. Backbone lr=1e-5, head lr=1e-3. 15 more epochs.' },
      { title: 'Medical Metrics', detail: 'Optimize for recall >95% (missing disease is dangerous). Compute AUC-ROC.' },
      { title: 'Grad-CAM', detail: 'Visualize WHERE the model looks. Doctors need interpretability for trust.' },
    ],
    code: `pos_weight = torch.tensor([num_normal / num_pneumonia]).to(device)
criterion = nn.BCEWithLogitsLoss(pos_weight=pos_weight)
# Discriminative learning rates
optimizer = optim.AdamW([
    {"params": model.features[-2:].parameters(), "lr": 1e-5},
    {"params": model.classifier.parameters(), "lr": 1e-3},
])`,
  },
  {
    num: 7, title: 'Mini GPT Text Generator', domain: 'NLP / Generative', diff: 'Advanced', color: '#748FFC',
    desc: 'Build a transformer from scratch that generates text. Understand the architecture behind ChatGPT and Claude.',
    concepts: ['Self-attention', 'Multi-head attention', 'Positional encoding', 'Causal masking', 'Temperature sampling'],
    realWorld: 'ChatGPT, Claude, Gemini, Copilot, every modern LLM. Understanding this = understanding the most impactful AI tech today.',
    steps: [
      { title: 'Data', detail: 'Shakespeare text, char-level tokenization. vocab_size ≈ 65 characters.' },
      { title: 'Self-Attention', detail: 'attn = softmax(QK^T / sqrt(d)) × V. Add causal mask. THE core mechanism.' },
      { title: 'Multi-Head', detail: 'Split into num_heads parallel attention ops. Each attends differently. Concat + project.' },
      { title: 'Transformer Block', detail: 'Attention → LayerNorm → FFN(Linear→GELU→Linear) → LayerNorm. Residual connections. Stack 4-6.' },
      { title: 'Positional Encoding', detail: 'Learned embeddings for positions. Without this, model has no concept of word order.' },
      { title: 'Train', detail: 'Teacher forcing: predict next token. CrossEntropyLoss. AdamW with warmup + cosine decay.' },
      { title: 'Generate', detail: 'Start from prompt, predict next, append, repeat. Implement temperature, top-k, top-p sampling.' },
      { title: 'Scale Up', detail: 'Compare 2M vs 10M params. Plot loss curves. Generate at different temperatures.' },
    ],
    code: `class SelfAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        self.head_dim = d_model // num_heads
        self.qkv = nn.Linear(d_model, 3 * d_model)
        self.proj = nn.Linear(d_model, d_model)
    def forward(self, x, mask=None):
        B, T, C = x.shape
        qkv = self.qkv(x).reshape(B, T, 3, -1, self.head_dim)
        q, k, v = qkv.permute(2, 0, 3, 1, 4)
        attn = (q @ k.transpose(-2,-1)) / self.head_dim**0.5
        if mask is not None: attn = attn.masked_fill(mask==0, -1e9)
        return self.proj((attn.softmax(-1) @ v).transpose(1,2).reshape(B,T,C))`,
  },
  {
    num: 8, title: 'Object Detection (YOLO-style)', domain: 'Computer Vision', diff: 'Advanced', color: '#9775FA',
    desc: 'Detect and localize multiple objects with bounding boxes. Learn anchor boxes, IoU, and non-max suppression.',
    concepts: ['Bounding box regression', 'IoU', 'Non-max suppression', 'Multi-task loss', 'Feature pyramid'],
    realWorld: 'Self-driving cars, security cameras, warehouse robots, AR, drone surveillance, manufacturing QA.',
    steps: [
      { title: 'Dataset', detail: 'PASCAL VOC. Each image has bounding boxes (x,y,w,h) + class labels.' },
      { title: 'YOLO Design', detail: 'Divide image into SxS grid. Each cell predicts B boxes + confidence + C classes.' },
      { title: 'Backbone', detail: 'ResNet-34 pretrained. Remove last layer. Add detection head conv layers.' },
      { title: 'IoU', detail: 'Intersection over Union: overlap / union. IoU > 0.5 = correct detection.' },
      { title: 'YOLO Loss', detail: 'box_loss (MSE coords) + conf_loss (BCE) + class_loss (CE). Weight for object cells.' },
      { title: 'NMS', detail: 'Sort by confidence, keep best, remove overlapping (IoU>0.5), repeat.' },
      { title: 'Train & Eval', detail: 'mAP metric. Start with 2-3 classes. Visualize predictions with boxes.' },
      { title: 'Deploy', detail: 'TorchScript export. Benchmark FPS. ONNX for production.' },
    ],
    code: `def compute_iou(box1, box2):
    x1 = torch.max(box1[...,0], box2[...,0])
    y1 = torch.max(box1[...,1], box2[...,1])
    x2 = torch.min(box1[...,2], box2[...,2])
    y2 = torch.min(box1[...,3], box2[...,3])
    inter = (x2-x1).clamp(0) * (y2-y1).clamp(0)
    union = (box1[...,2]-box1[...,0])*(box1[...,3]-box1[...,1]) + \\
            (box2[...,2]-box2[...,0])*(box2[...,3]-box2[...,1]) - inter
    return inter / (union + 1e-6)`,
  },
  {
    num: 9, title: 'RL Agent: CartPole', domain: 'Reinforcement Learning', diff: 'Advanced', color: '#DA77F2',
    desc: 'Train an agent to balance a pole using Deep Q-Networks. Learn trial-and-error learning from scratch.',
    concepts: ['DQN', 'Experience replay', 'Epsilon-greedy', 'Target network', 'Q-values', 'Reward signal'],
    realWorld: 'AlphaGo, robot locomotion, autonomous navigation, chip design (Google TPU), data center cooling optimization.',
    steps: [
      { title: 'Environment', detail: 'gymnasium CartPole-v1. State: [cart_pos, cart_vel, angle, angular_vel]. Actions: left/right.' },
      { title: 'Q-Network', detail: 'Linear(4, 128) → ReLU → Linear(128, 128) → ReLU → Linear(128, 2). Outputs Q per action.' },
      { title: 'Replay Buffer', detail: 'Store (s, a, r, s\', done). Sample random batches. Breaks temporal correlations.' },
      { title: 'Epsilon-Greedy', detail: 'P(random)=epsilon, else argmax(Q). Decay epsilon 1.0 → 0.01 over training.' },
      { title: 'DQN Update', detail: 'target = r + gamma * max(Q_target(s\')). Loss = MSE(Q(s,a), target).' },
      { title: 'Target Network', detail: 'Copy of Q-net, updated every 100 steps. Stabilizes training targets.' },
      { title: 'Train', detail: '500+ episodes. Plot rewards. Should learn to balance for 500 steps in 200-300 episodes.' },
      { title: 'Advanced', detail: 'Double DQN, Dueling DQN. Compare learning curves. Render trained agent.' },
    ],
    code: `class DQN(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(4, 128), nn.ReLU(),
            nn.Linear(128, 128), nn.ReLU(),
            nn.Linear(128, 2),
        )
    def select_action(self, state, epsilon):
        if random.random() < epsilon:
            return random.randint(0, 1)
        with torch.no_grad():
            return self.net(state).argmax().item()`,
  },
  {
    num: 10, title: 'Movie Recommendation System', domain: 'RecSys', diff: 'Advanced', color: '#F783AC',
    desc: 'Build Netflix-style recommendations using neural collaborative filtering with learned user/movie embeddings.',
    concepts: ['nn.Embedding', 'Matrix factorization', 'User/item vectors', 'Cold start', 'RMSE', 'Hit Rate@K'],
    realWorld: 'Netflix, Spotify Discover Weekly, YouTube recommendations, Amazon product suggestions, news feed ranking.',
    steps: [
      { title: 'Data', detail: 'MovieLens 100K: 100K ratings from 943 users on 1682 movies. Split 80/20.' },
      { title: 'Build NCF', detail: 'User embed(943, 64) + Movie embed(1682, 64) + biases. Dot product + MLP path combined.' },
      { title: 'DataLoader', detail: 'Custom Dataset: (user_id, movie_id, rating). batch_size=256, shuffle=True.' },
      { title: 'Train', detail: 'MSELoss, AdamW, weight_decay=1e-5. Clamp predictions to [1,5]. 20 epochs.' },
      { title: 'Evaluate', detail: 'RMSE on test. Hit Rate@10: was actual next movie in top 10 predictions?' },
      { title: 'Visualize', detail: 't-SNE on movie embeddings. Similar movies cluster (all Star Wars together).' },
      { title: 'Cold Start', detail: 'New user solutions: onboarding preferences, content features, popular defaults.' },
      { title: 'Deploy', detail: 'FastAPI endpoint: user_id → top 10 movies. Cache embeddings for speed.' },
    ],
    code: `class NeuralCF(nn.Module):
    def __init__(self, n_users, n_items, dim=64):
        super().__init__()
        self.u_emb = nn.Embedding(n_users, dim)
        self.i_emb = nn.Embedding(n_items, dim)
        self.u_bias = nn.Embedding(n_users, 1)
        self.i_bias = nn.Embedding(n_items, 1)
        self.mlp = nn.Sequential(
            nn.Linear(dim*2, 128), nn.ReLU(), nn.Dropout(0.3),
            nn.Linear(128, 64), nn.ReLU(), nn.Linear(64, 1))
        self.mu = nn.Parameter(torch.tensor(3.5))
    def forward(self, u, i):
        ue, ie = self.u_emb(u), self.i_emb(i)
        dot = (ue * ie).sum(1, keepdim=True)
        mlp = self.mlp(torch.cat([ue, ie], 1))
        return (self.mu + self.u_bias(u) + self.i_bias(i) + dot + mlp).squeeze().clamp(1,5)`,
  },
]

const diffColors = { Beginner: '#69DB7C', Intermediate: '#FFD43B', Advanced: '#FF6B6B' }

export default function ProjectsRoadmap({ accentColor, onComplete }) {
  const [activeProject, setActiveProject] = useState(0)
  const [expandedSteps, setExpandedSteps] = useState(new Set())

  const toggleStep = (idx) => {
    setExpandedSteps(prev => {
      const next = new Set(prev)
      next.has(idx) ? next.delete(idx) : next.add(idx)
      return next
    })
  }

  const proj = projects[activeProject]

  return (
    <div>
      <p className="lesson-intro">
        10 hands-on projects across 10 completely different domains — from computer vision to reinforcement learning.
        Each project is a complete, step-by-step guide designed to build a different PyTorch muscle.
      </p>

      {/* PDF EXPORT BUTTON */}
      <div style={{ marginBottom: 28 }}>
        <motion.button
          onClick={generateProjectsPdf}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: '14px 28px',
            borderRadius: 14,
            border: `1px solid ${accentColor}44`,
            background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
            color: accentColor,
            fontSize: 14,
            fontWeight: 800,
            cursor: 'pointer',
            fontFamily: 'inherit',
            letterSpacing: '0.3px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 18 }}>📄</span>
          Download All 10 Projects as PDF
        </motion.button>
      </div>

      {/* PROJECT SELECTOR — Horizontal scrollable cards */}
      <div style={{
        display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12, marginBottom: 24,
        scrollbarWidth: 'thin',
      }}>
        {projects.map((p, i) => (
          <motion.button
            key={i}
            onClick={() => { setActiveProject(i); setExpandedSteps(new Set()) }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            style={{
              flexShrink: 0,
              padding: '12px 16px',
              borderRadius: 14,
              border: `1px solid ${activeProject === i ? p.color + '55' : 'rgba(255,255,255,0.05)'}`,
              background: activeProject === i
                ? `linear-gradient(135deg, ${p.color}18, ${p.color}08)`
                : 'rgba(255,255,255,0.02)',
              color: activeProject === i ? p.color : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              fontFamily: 'inherit',
              textAlign: 'left',
              minWidth: 140,
              transition: 'all 0.25s',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1, opacity: 0.6, marginBottom: 4 }}>
              PROJECT {p.num}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>{p.title}</div>
            <div style={{
              marginTop: 6, fontSize: 9, fontWeight: 700,
              color: diffColors[p.diff],
              background: diffColors[p.diff] + '15',
              display: 'inline-block',
              padding: '2px 8px',
              borderRadius: 6,
            }}>
              {p.diff}
            </div>
          </motion.button>
        ))}
      </div>

      {/* ACTIVE PROJECT DETAIL */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div className="concept-card" style={{ borderColor: proj.color + '22' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <h3 style={{ color: proj.color, fontSize: 20, marginBottom: 4 }}>
                  Project {proj.num}: {proj.title}
                </h3>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {proj.domain} &nbsp;|&nbsp;
                  <span style={{ color: diffColors[proj.diff] }}>{proj.diff}</span>
                </div>
              </div>
            </div>

            <p className="desc" style={{ marginBottom: 20 }}>{proj.desc}</p>

            {/* Key Concepts */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
              {proj.concepts.map((c, i) => (
                <span key={i} style={{
                  padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                  background: proj.color + '12', color: proj.color,
                  border: `1px solid ${proj.color}22`,
                }}>
                  {c}
                </span>
              ))}
            </div>

            <div className="real-world-box">
              <div className="label">🌍 Real-World Application</div>
              <p>{proj.realWorld}</p>
            </div>
          </div>

          {/* STEP-BY-STEP */}
          <div style={{ marginTop: 24 }}>
            <h2 className="section-title">
              <span className="dot" style={{ background: proj.color }} />
              Step-by-Step Guide
            </h2>

            {proj.steps.map((step, i) => (
              <motion.div
                key={i}
                className="concept-card"
                style={{
                  cursor: 'pointer',
                  borderColor: expandedSteps.has(i) ? proj.color + '33' : undefined,
                  padding: expandedSteps.has(i) ? 24 : '16px 24px',
                }}
                onClick={() => toggleStep(i)}
                layout
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: proj.color + '15',
                    color: proj.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 900, flexShrink: 0,
                    border: `1px solid ${proj.color}22`,
                  }}>
                    {i + 1}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 15 }}>{step.title}</h3>
                  <span style={{
                    marginLeft: 'auto', fontSize: 14, color: 'var(--text-muted)',
                    transform: expandedSteps.has(i) ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s',
                  }}>
                    ▾
                  </span>
                </div>

                <AnimatePresence>
                  {expandedSteps.has(i) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="desc" style={{ marginTop: 14, paddingLeft: 44 }}>
                        {step.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CODE */}
          <div style={{ marginTop: 24 }}>
            <h2 className="section-title">
              <span className="dot" style={{ background: proj.color }} />
              Core Code
            </h2>
            <CodeBlock code={proj.code} filename={`project_${proj.num}.py`} />
          </div>
        </motion.div>
      </AnimatePresence>

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
