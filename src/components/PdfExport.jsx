import jsPDF from 'jspdf'

export function generateProjectsPdf() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageW = 210
  const margin = 18
  const contentW = pageW - margin * 2
  let y = 20

  const colors = {
    title: [255, 107, 107],
    heading: [77, 171, 247],
    subheading: [255, 169, 77],
    step: [105, 219, 124],
    body: [180, 180, 200],
    muted: [120, 120, 150],
    bg: [10, 10, 24],
    cardBg: [16, 20, 40],
  }

  const addPage = () => {
    doc.addPage()
    y = 20
    // Page bg
    doc.setFillColor(...colors.bg)
    doc.rect(0, 0, 210, 297, 'F')
  }

  const checkSpace = (needed) => {
    if (y + needed > 275) addPage()
  }

  const wrapText = (text, maxWidth, fontSize) => {
    doc.setFontSize(fontSize)
    return doc.splitTextToSize(text, maxWidth)
  }

  // Page background
  doc.setFillColor(...colors.bg)
  doc.rect(0, 0, 210, 297, 'F')

  // ═══ COVER PAGE ═══
  doc.setTextColor(...colors.title)
  doc.setFontSize(32)
  doc.setFont('helvetica', 'bold')
  doc.text('PyTorch Projects', pageW / 2, 60, { align: 'center' })

  doc.setFontSize(16)
  doc.setTextColor(...colors.heading)
  doc.text('10 Step-by-Step Projects', pageW / 2, 75, { align: 'center' })
  doc.text('From Beginner to Advanced', pageW / 2, 85, { align: 'center' })

  doc.setFontSize(11)
  doc.setTextColor(...colors.muted)
  doc.text('A comprehensive guide to mastering PyTorch', pageW / 2, 105, { align: 'center' })
  doc.text('through diverse, real-world applications', pageW / 2, 113, { align: 'center' })

  doc.setFontSize(9)
  doc.setTextColor(...colors.muted)
  doc.text('Generated from PyTorch Interactive Guide', pageW / 2, 140, { align: 'center' })

  // ═══ TABLE OF CONTENTS ═══
  addPage()
  doc.setTextColor(...colors.title)
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.text('Table of Contents', margin, y)
  y += 14

  const projects = [
    { num: 1, title: 'Handwritten Digit Classifier (MNIST)', domain: 'Computer Vision', difficulty: 'Beginner' },
    { num: 2, title: 'Sentiment Analysis on Movie Reviews', domain: 'NLP', difficulty: 'Beginner' },
    { num: 3, title: 'House Price Prediction', domain: 'Tabular / Regression', difficulty: 'Beginner' },
    { num: 4, title: 'Image Style Transfer', domain: 'Computer Vision / Generative', difficulty: 'Intermediate' },
    { num: 5, title: 'Music Genre Classifier from Audio', domain: 'Audio / Signal Processing', difficulty: 'Intermediate' },
    { num: 6, title: 'Chest X-Ray Pneumonia Detection', domain: 'Medical Imaging', difficulty: 'Intermediate' },
    { num: 7, title: 'Text Generation with Transformers', domain: 'NLP / Generative', difficulty: 'Advanced' },
    { num: 8, title: 'Object Detection (YOLOv-style)', domain: 'Computer Vision', difficulty: 'Advanced' },
    { num: 9, title: 'Reinforcement Learning: CartPole', domain: 'RL / Control', difficulty: 'Advanced' },
    { num: 10, title: 'Recommendation System with Embeddings', domain: 'RecSys / Collaborative Filtering', difficulty: 'Advanced' },
  ]

  projects.forEach((p) => {
    doc.setTextColor(...colors.subheading)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text(`Project ${p.num}:  ${p.title}`, margin, y)
    doc.setTextColor(...colors.muted)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(`${p.domain}  |  ${p.difficulty}`, margin + 4, y + 5)
    y += 14
  })

  // ═══ PROJECTS ═══
  const fullProjects = [
    {
      num: 1, title: 'Handwritten Digit Classifier (MNIST)',
      domain: 'Computer Vision', difficulty: 'Beginner',
      goal: 'Build a CNN that classifies handwritten digits (0-9) with 99%+ accuracy. This is the "Hello World" of deep learning.',
      concepts: 'Tensors, nn.Module, Conv2d, MaxPool2d, ReLU, CrossEntropyLoss, SGD, DataLoader, Training Loop, GPU usage',
      realWorld: 'Postal services use similar models to read ZIP codes. Banks use them to read handwritten checks. This same architecture scales to reading license plates, forms, and receipts.',
      steps: [
        'Step 1: Setup & Data Loading — Import torch, torchvision. Load MNIST with transforms.ToTensor() and transforms.Normalize((0.1307,), (0.3081,)). Create DataLoaders with batch_size=64, shuffle=True for train.',
        'Step 2: Explore the Data — Print shapes: images are [1, 28, 28] (1 channel grayscale, 28x28 pixels). Visualize 16 samples using matplotlib. Check class distribution (should be roughly equal).',
        'Step 3: Build the CNN — Create a class inheriting nn.Module. Architecture: Conv2d(1,32,3,padding=1) → ReLU → MaxPool2d(2) → Conv2d(32,64,3,padding=1) → ReLU → MaxPool2d(2) → Flatten → Linear(64*7*7, 128) → ReLU → Dropout(0.25) → Linear(128, 10).',
        'Step 4: Define Loss & Optimizer — criterion = nn.CrossEntropyLoss() (for multi-class). optimizer = torch.optim.SGD(model.parameters(), lr=0.01, momentum=0.9). Move model to GPU with model.to(device).',
        'Step 5: Training Loop — For each epoch: set model.train(), iterate batches, zero_grad → forward → loss → backward → step. Track running loss and accuracy. Print every 100 batches.',
        'Step 6: Validation — After each epoch, model.eval() + torch.no_grad(). Run validation set. Track val_loss and val_accuracy. Save model if val_accuracy improves (early stopping).',
        'Step 7: Evaluation — Load best model. Run on test set. Print final accuracy. Create confusion matrix. Visualize misclassified examples to understand failure cases.',
        'Step 8: Experiment — Try: (a) adding BatchNorm2d after each conv, (b) using Adam instead of SGD, (c) adding data augmentation (RandomRotation, RandomAffine). Compare results.',
      ],
      code: `class DigitCNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(1, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        )
        self.classifier = nn.Sequential(
            nn.Flatten(),
            nn.Linear(64 * 7 * 7, 128), nn.ReLU(), nn.Dropout(0.25),
            nn.Linear(128, 10),
        )
    def forward(self, x):
        return self.classifier(self.features(x))`,
    },
    {
      num: 2, title: 'Sentiment Analysis on Movie Reviews',
      domain: 'NLP', difficulty: 'Beginner',
      goal: 'Build an LSTM model that classifies movie reviews as positive or negative using the IMDB dataset.',
      concepts: 'nn.Embedding, LSTM, padding sequences, vocabulary building, BCEWithLogitsLoss, text preprocessing',
      realWorld: 'Amazon, Yelp, and Twitter use sentiment analysis to gauge customer satisfaction at scale. It powers brand monitoring, product feedback analysis, and social media trend detection.',
      steps: [
        'Step 1: Data Preparation — Download IMDB dataset (25K train, 25K test reviews). Tokenize text using simple whitespace splitting. Build a vocabulary from the top 10,000 most frequent words. Map words to integer IDs.',
        'Step 2: Sequence Padding — Reviews have different lengths. Pad all sequences to max_length=256 (truncate longer, pad shorter with 0). Create a custom Dataset class returning (token_ids, label).',
        'Step 3: Build Embedding + LSTM Model — nn.Embedding(vocab_size=10000, embed_dim=128, padding_idx=0) → nn.LSTM(128, 256, num_layers=2, batch_first=True, dropout=0.3, bidirectional=True) → take last hidden state → Linear(512, 1).',
        'Step 4: Loss & Optimizer — Use BCEWithLogitsLoss (binary classification). AdamW optimizer with lr=0.001. Gradient clipping: torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0).',
        'Step 5: Training — Train for 5-10 epochs. Monitor train/val loss. The key metric is binary accuracy (prediction > 0 = positive). Expect ~85-88% accuracy with this basic approach.',
        'Step 6: Error Analysis — Print the most confidently wrong predictions. Often they contain sarcasm or mixed sentiment ("The movie was so bad it was good"). Understand model limitations.',
        'Step 7: Improvements — Try pretrained GloVe embeddings (freeze them initially), then unfreeze. This should boost accuracy to ~89-91%. Compare with and without bidirectional LSTM.',
        'Step 8: Deploy — Write a predict(text) function that tokenizes new text, converts to tensor, and outputs sentiment + confidence score.',
      ],
      code: `class SentimentLSTM(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, hidden=256):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden, num_layers=2,
                           batch_first=True, dropout=0.3, bidirectional=True)
        self.fc = nn.Linear(hidden * 2, 1)
    def forward(self, x):
        emb = self.embed(x)
        _, (hn, _) = self.lstm(emb)
        hidden = torch.cat([hn[-2], hn[-1]], dim=1)
        return self.fc(hidden).squeeze()`,
    },
    {
      num: 3, title: 'House Price Prediction',
      domain: 'Tabular / Regression', difficulty: 'Beginner',
      goal: 'Build a fully-connected neural network to predict house prices from features like square footage, bedrooms, location, etc.',
      concepts: 'nn.Linear, MSELoss, feature normalization, train/val/test splits, regression metrics (MAE, RMSE, R²)',
      realWorld: 'Zillow, Redfin, and real estate companies use similar models (Zestimate). Banks use property valuation for mortgage approvals. This teaches you tabular data ML which is used in finance, healthcare, insurance.',
      steps: [
        'Step 1: Data Loading — Use Kaggle Housing Prices dataset or sklearn.datasets.fetch_california_housing. Load into pandas DataFrame. Explore: df.describe(), df.corr(), missing values.',
        'Step 2: Feature Engineering — Handle missing values (fill with median). One-hot encode categorical features (neighborhood, house_style). Normalize numerical features: (x - mean) / std using StandardScaler.',
        'Step 3: Create Dataset & DataLoader — Custom Dataset returning (features_tensor, price_tensor). Split 80/10/10 train/val/test. DataLoader with batch_size=32.',
        'Step 4: Build Model — nn.Sequential: Linear(num_features, 256) → ReLU → Dropout(0.2) → Linear(256, 128) → ReLU → Dropout(0.2) → Linear(128, 64) → ReLU → Linear(64, 1). No activation on output (regression).',
        'Step 5: Loss & Optimizer — MSELoss for training. Also compute MAE and R² for monitoring. AdamW with lr=0.001 and weight_decay=0.01.',
        'Step 6: Train — 100 epochs. Monitor train/val MSE. Use LR scheduling (ReduceLROnPlateau). Implement early stopping when val loss plateaus for 10 epochs.',
        'Step 7: Evaluate — Compute RMSE, MAE, and R² on test set. Plot predicted vs actual prices (should be close to diagonal line). Analyze residuals.',
        'Step 8: Feature Importance — Use gradient-based attribution: compute |∂output/∂feature| averaged over test set. This tells you which features matter most.',
      ],
      code: `model = nn.Sequential(
    nn.Linear(num_features, 256), nn.ReLU(), nn.Dropout(0.2),
    nn.Linear(256, 128), nn.ReLU(), nn.Dropout(0.2),
    nn.Linear(128, 64), nn.ReLU(),
    nn.Linear(64, 1),
)
criterion = nn.MSELoss()
optimizer = optim.AdamW(model.parameters(), lr=0.001, weight_decay=0.01)`,
    },
    {
      num: 4, title: 'Image Style Transfer',
      domain: 'Computer Vision / Generative', difficulty: 'Intermediate',
      goal: 'Transfer the artistic style of one image (e.g., Van Gogh) onto the content of another image (e.g., your photo).',
      concepts: 'Pretrained VGG19, feature extraction, Gram matrix, content loss, style loss, optimization of image pixels',
      realWorld: 'This is the technology behind apps like Prisma, DeepArt, and Instagram art filters. It demonstrates how neural networks "see" images — separating content from style.',
      steps: [
        'Step 1: Load Pretrained VGG19 — Use torchvision.models.vgg19(pretrained=True).features. Freeze all parameters. Extract features from specific layers: conv1_1, conv2_1, conv3_1, conv4_1, conv4_2, conv5_1.',
        'Step 2: Load Content & Style Images — Resize both to 512x512 (or 256 for faster). Normalize with ImageNet stats. The content image is what you want to transform. The style image is the artistic reference.',
        'Step 3: Define Gram Matrix — gram(features) = features.view(C, -1) @ features.view(C, -1).T / (C*H*W). This captures texture/style information by measuring feature correlations.',
        'Step 4: Define Losses — Content loss: MSE between target and content features at conv4_2. Style loss: MSE between Gram matrices at multiple layers. Total loss = alpha * content_loss + beta * style_loss.',
        'Step 5: Optimize the Output Image — Start from a copy of the content image (requires_grad=True). Use LBFGS optimizer (better for this task). Run 300-500 iterations optimizing the pixel values directly.',
        'Step 6: Experiment with Weights — alpha=1, beta=1e6 gives strong style. Reduce beta for subtler effect. Try different layer combinations for content and style loss.',
        'Step 7: Multi-Style Blending — Combine styles from multiple images by averaging their Gram matrices. Create unique artistic blends.',
        'Step 8: Real-Time Style Transfer — For bonus: implement a feed-forward network (TransformerNet) that learns to apply a specific style instantly, instead of optimizing per image.',
      ],
      code: `def gram_matrix(features):
    B, C, H, W = features.size()
    F = features.view(B, C, -1)
    return torch.bmm(F, F.transpose(1, 2)) / (C * H * W)

# Optimize the generated image directly
generated = content_img.clone().requires_grad_(True)
optimizer = optim.LBFGS([generated])`,
    },
    {
      num: 5, title: 'Music Genre Classifier from Audio',
      domain: 'Audio / Signal Processing', difficulty: 'Intermediate',
      goal: 'Classify music clips into genres (rock, jazz, classical, etc.) using mel spectrograms and CNNs.',
      concepts: 'torchaudio, mel spectrograms, Conv2d on spectrograms, data augmentation for audio, multi-class classification',
      realWorld: 'Spotify, Apple Music, and Shazam use audio classification for auto-tagging, playlist generation, and music discovery. The same approach works for environmental sound classification (sirens, speech, etc.).',
      steps: [
        'Step 1: Data & Audio Loading — Use GTZAN dataset (1000 tracks, 10 genres, 30s each). Load with torchaudio.load(). Resample to 22050 Hz if needed.',
        'Step 2: Feature Extraction — Convert raw waveform to mel spectrogram: torchaudio.transforms.MelSpectrogram(sample_rate=22050, n_mels=128, n_fft=2048, hop_length=512). Apply AmplitudeToDB for log scaling.',
        'Step 3: Data Preparation — Split each 30s track into 3-second clips (10 clips per track). This gives 10x more training data. Each spectrogram is now a [1, 128, 130] "image".',
        'Step 4: Build CNN — Treat spectrograms as images! Conv2d(1, 32, 3) → BN → ReLU → MaxPool → Conv2d(32, 64, 3) → BN → ReLU → MaxPool → Conv2d(64, 128, 3) → BN → ReLU → AdaptiveAvgPool2d(1) → Linear(128, 10).',
        'Step 5: Audio Augmentation — Random time masking (zero out random time segments), frequency masking (zero out random frequency bands), random gain changes. Dramatically improves generalization.',
        'Step 6: Train — CrossEntropyLoss, AdamW lr=0.001. Train for 50 epochs. Use cosine annealing scheduler. Expect ~75-85% accuracy on 10 genres.',
        'Step 7: Confusion Matrix — Analyze which genres get confused. Rock vs metal? Classical vs jazz? This reveals what the model finds similar, which is musically interesting.',
        'Step 8: Real-Time Prediction — Record audio from microphone, convert to mel spectrogram, classify in real-time. Create a simple loop that predicts the genre every 3 seconds.',
      ],
      code: `mel_transform = torchaudio.transforms.MelSpectrogram(
    sample_rate=22050, n_mels=128, n_fft=2048, hop_length=512
)
db_transform = torchaudio.transforms.AmplitudeToDB()

waveform, sr = torchaudio.load("song.wav")
spectrogram = db_transform(mel_transform(waveform))
# Shape: [1, 128, time_steps] — treat as a grayscale image!`,
    },
    {
      num: 6, title: 'Chest X-Ray Pneumonia Detection',
      domain: 'Medical Imaging', difficulty: 'Intermediate',
      goal: 'Detect pneumonia from chest X-rays using transfer learning, achieving radiologist-level accuracy.',
      concepts: 'Transfer learning (EfficientNet), class imbalance handling, binary classification, data augmentation, evaluation metrics (precision, recall, F1, AUC-ROC)',
      realWorld: 'AI-assisted radiology is one of the most impactful ML applications. CheXNet (Stanford) demonstrated superhuman performance on this task. Similar models are deployed in hospitals worldwide.',
      steps: [
        'Step 1: Dataset — Use Kaggle Chest X-Ray dataset (5,863 images: Normal vs Pneumonia). Note class imbalance: ~3x more pneumonia than normal. Split into train/val/test.',
        'Step 2: Augmentation Strategy — Random horizontal flip, rotation (±15°), brightness/contrast jitter, random resized crop. Medical images need careful augmentation (no vertical flip — anatomy is oriented).',
        'Step 3: Transfer Learning — Load EfficientNet-B0 pretrained on ImageNet. Freeze backbone. Replace classifier head: Dropout(0.3) → Linear(1280, 1). Binary output.',
        'Step 4: Handle Class Imbalance — Option A: Weighted loss (pos_weight in BCEWithLogitsLoss). Option B: Weighted sampler in DataLoader. Option C: Oversample minority class. Try all three.',
        'Step 5: Train Phase 1 — Train only the classifier head for 5 epochs. BCEWithLogitsLoss, AdamW lr=0.001. This gets you to ~90% accuracy quickly.',
        'Step 6: Train Phase 2 (Fine-tune) — Unfreeze last 2 blocks of EfficientNet. Use discriminative learning rates: backbone 1e-5, head 1e-3. Train 15 more epochs with cosine annealing.',
        'Step 7: Medical-Grade Evaluation — In medicine, missing a disease (false negative) is worse than a false alarm. Compute precision, recall, F1, and AUC-ROC. Aim for >95% recall even if precision drops.',
        'Step 8: Grad-CAM Visualization — Implement Grad-CAM to highlight which parts of the X-ray the model focuses on. This provides interpretability — doctors need to understand WHY the model made its prediction.',
      ],
      code: `# Weighted loss for class imbalance
num_normal, num_pneumonia = 1341, 3875
pos_weight = torch.tensor([num_normal / num_pneumonia]).to(device)
criterion = nn.BCEWithLogitsLoss(pos_weight=pos_weight)

# Discriminative learning rates for fine-tuning
optimizer = optim.AdamW([
    {"params": model.features[-2:].parameters(), "lr": 1e-5},
    {"params": model.classifier.parameters(), "lr": 1e-3},
])`,
    },
    {
      num: 7, title: 'Text Generation with Transformers',
      domain: 'NLP / Generative', difficulty: 'Advanced',
      goal: 'Build a mini GPT-style transformer from scratch that generates coherent text, character by character or token by token.',
      concepts: 'Self-attention, multi-head attention, positional encoding, causal masking, temperature sampling, top-k/top-p decoding',
      realWorld: 'This is the foundation of ChatGPT, Claude, Gemini, and every modern language model. Understanding this architecture means understanding the most impactful AI technology of our era.',
      steps: [
        'Step 1: Data — Use a small text corpus (Shakespeare, Wikipedia subset, or code). Tokenize character-level for simplicity (vocab_size ≈ 65) or use a simple word-level tokenizer.',
        'Step 2: Build Self-Attention — Implement scaled dot-product attention: attn = softmax(QK^T / sqrt(d)) * V. Add causal mask to prevent attending to future tokens. This is the core of transformers.',
        'Step 3: Multi-Head Attention — Split Q, K, V into num_heads parallel attention operations. Each head can attend to different relationships. Concatenate outputs and project.',
        'Step 4: Transformer Block — MultiHeadAttention → LayerNorm → FeedForward(Linear → GELU → Linear) → LayerNorm. Add residual connections (x + sublayer(x)). Stack 4-6 blocks.',
        'Step 5: Positional Encoding — Add sinusoidal or learned positional embeddings. Without these, the model has no concept of word order (attention is permutation-invariant).',
        'Step 6: Training — Teacher forcing: input = sequence[:-1], target = sequence[1:]. CrossEntropyLoss over vocabulary. AdamW with warmup + cosine decay. Train for many epochs on GPU.',
        'Step 7: Text Generation — Start with a prompt, predict next token, append it, repeat. Implement temperature (higher = more creative), top-k (only consider top k tokens), top-p/nucleus sampling.',
        'Step 8: Experiments — Try different model sizes (2M vs 10M params). Plot training loss curves. Generate text at different temperatures. Observe how quality improves with more training.',
      ],
      code: `class SelfAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        self.num_heads = num_heads
        self.head_dim = d_model // num_heads
        self.qkv = nn.Linear(d_model, 3 * d_model)
        self.proj = nn.Linear(d_model, d_model)

    def forward(self, x, mask=None):
        B, T, C = x.shape
        qkv = self.qkv(x).reshape(B, T, 3, self.num_heads, self.head_dim)
        q, k, v = qkv.permute(2, 0, 3, 1, 4)
        attn = (q @ k.transpose(-2, -1)) / (self.head_dim ** 0.5)
        if mask is not None:
            attn = attn.masked_fill(mask == 0, float('-inf'))
        attn = torch.softmax(attn, dim=-1)
        out = (attn @ v).transpose(1, 2).reshape(B, T, C)
        return self.proj(out)`,
    },
    {
      num: 8, title: 'Object Detection (YOLO-style)',
      domain: 'Computer Vision', difficulty: 'Advanced',
      goal: 'Detect and localize multiple objects in images with bounding boxes and class labels, using a simplified YOLO architecture.',
      concepts: 'Bounding box regression, anchor boxes, IoU (Intersection over Union), non-max suppression, multi-task loss, feature pyramid',
      realWorld: 'Self-driving cars, security cameras, warehouse robots, and augmented reality all rely on object detection. YOLO processes 30+ frames per second for real-time applications.',
      steps: [
        'Step 1: Dataset — Use PASCAL VOC or COCO (start with a subset). Each image has bounding boxes (x, y, w, h) and class labels. Write a Dataset that loads images + annotations.',
        'Step 2: Understand YOLO Architecture — Divide image into SxS grid. Each cell predicts B bounding boxes + confidence + C class probabilities. Output tensor: [S, S, B*(5+C)].',
        'Step 3: Build Backbone — Use pretrained ResNet-34 features. Remove last layer. Add detection head: Conv2d layers that output [batch, S*S*(B*5+C), grid, grid].',
        'Step 4: IoU Computation — Implement Intersection over Union: area_overlap / area_union. This measures how well predicted boxes match ground truth. IoU > 0.5 is typically a "correct" detection.',
        'Step 5: YOLO Loss — Multi-component: box_loss (MSE for x,y,w,h coordinates) + confidence_loss (BCE for objectness) + class_loss (CrossEntropy). Weight box loss higher for cells containing objects.',
        'Step 6: Non-Maximum Suppression — After prediction, many overlapping boxes exist. NMS: sort by confidence, keep highest, remove all boxes with IoU > 0.5 with kept box, repeat.',
        'Step 7: Train & Evaluate — Use mAP (mean Average Precision) as the evaluation metric. Start with a simple dataset (2-3 classes). Visualize predictions with bounding boxes on images.',
        'Step 8: Speed Optimization — Export model to TorchScript for faster inference. Benchmark FPS. Try ONNX export for deployment. Compare speed vs accuracy trade-offs.',
      ],
      code: `def compute_iou(box1, box2):
    x1 = torch.max(box1[..., 0], box2[..., 0])
    y1 = torch.max(box1[..., 1], box2[..., 1])
    x2 = torch.min(box1[..., 2], box2[..., 2])
    y2 = torch.min(box1[..., 3], box2[..., 3])
    intersection = (x2 - x1).clamp(0) * (y2 - y1).clamp(0)
    area1 = (box1[...,2]-box1[...,0]) * (box1[...,3]-box1[...,1])
    area2 = (box2[...,2]-box2[...,0]) * (box2[...,3]-box2[...,1])
    return intersection / (area1 + area2 - intersection + 1e-6)`,
    },
    {
      num: 9, title: 'Reinforcement Learning: CartPole',
      domain: 'RL / Control', difficulty: 'Advanced',
      goal: 'Train an agent to balance a pole on a cart using Deep Q-Networks (DQN). The agent learns purely from trial and error.',
      concepts: 'Policy networks, Q-values, experience replay, epsilon-greedy exploration, target networks, reward shaping',
      realWorld: 'RL powers game-playing AI (AlphaGo, Atari), robot locomotion, autonomous navigation, chip design (Google TPU), and even optimizing data center cooling (DeepMind reduced Google energy by 40%).',
      steps: [
        'Step 1: Environment Setup — Install gymnasium (pip install gymnasium). env = gym.make("CartPole-v1"). The state is [cart_pos, cart_vel, pole_angle, pole_angular_vel]. Actions: push left or right.',
        'Step 2: Build Q-Network — Simple MLP: Linear(4, 128) → ReLU → Linear(128, 128) → ReLU → Linear(128, 2). Outputs Q-values for each action. Higher Q = better expected reward.',
        'Step 3: Experience Replay Buffer — Store (state, action, reward, next_state, done) tuples. Sample random mini-batches for training. This breaks correlation between consecutive experiences.',
        'Step 4: Epsilon-Greedy Policy — With probability epsilon, take random action (explore). Otherwise take argmax(Q(state)) (exploit). Decay epsilon from 1.0 to 0.01 over training.',
        'Step 5: DQN Training Loop — Sample batch from replay buffer. Compute target: reward + gamma * max(Q_target(next_state)). Loss = MSE(Q(state, action), target). Update Q-network.',
        'Step 6: Target Network — Use a separate target network (copy of Q-network, updated periodically). This stabilizes training by providing consistent targets. Update every 100 steps.',
        'Step 7: Train & Monitor — Train for 500+ episodes. Plot episode rewards over time. The agent should learn to balance the pole for 500 steps (the max) within 200-300 episodes.',
        'Step 8: Advanced — Try Double DQN (use Q-network to select actions, target-network to evaluate). Try Dueling DQN. Compare learning curves. Render the trained agent playing.',
      ],
      code: `class DQN(nn.Module):
    def __init__(self, state_dim=4, action_dim=2):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(state_dim, 128), nn.ReLU(),
            nn.Linear(128, 128), nn.ReLU(),
            nn.Linear(128, action_dim),
        )
    def forward(self, x):
        return self.net(x)
    def select_action(self, state, epsilon):
        if random.random() < epsilon:
            return random.randint(0, 1)
        with torch.no_grad():
            return self(state).argmax().item()`,
    },
    {
      num: 10, title: 'Recommendation System with Embeddings',
      domain: 'RecSys / Collaborative Filtering', difficulty: 'Advanced',
      goal: 'Build a neural collaborative filtering system that recommends movies to users based on their rating history.',
      concepts: 'nn.Embedding, matrix factorization, user/item representations, implicit vs explicit feedback, evaluation (Hit Rate, NDCG)',
      realWorld: 'Netflix, Spotify, YouTube, Amazon — every major platform uses recommendation systems. This project teaches you to build the core engine behind "Recommended for you" features.',
      steps: [
        'Step 1: Data — Use MovieLens 100K dataset (100K ratings, 943 users, 1682 movies). Load ratings as (user_id, movie_id, rating) triples. Split 80/20 train/test.',
        'Step 2: Build NCF Model — User embedding (943, 64) + Movie embedding (1682, 64) + User bias + Movie bias. Dot product path + MLP path. Combine: global_bias + user_bias + movie_bias + dot_product + mlp_output.',
        'Step 3: Dataset & DataLoader — Custom Dataset returning (user_id, movie_id, rating). DataLoader with batch_size=256, shuffle=True.',
        'Step 4: Training — MSELoss for rating prediction. AdamW with lr=0.001, weight_decay=1e-5. Clamp predictions to [1, 5]. Train 20 epochs. Monitor RMSE on validation set.',
        'Step 5: Evaluation — RMSE on test set. Also compute ranking metrics: for each user, rank all unseen movies by predicted score. Calculate Hit Rate@10 (was the actual next movie in top 10 predictions?).',
        'Step 6: Embedding Visualization — Extract learned movie embeddings. Use t-SNE or UMAP to project to 2D. Similar movies should cluster (all Star Wars films near each other, all comedies grouped).',
        'Step 7: Cold Start Problem — New users have no history. Solutions: ask for initial preferences (onboarding), use content features (movie genre, director), or popular items as defaults.',
        'Step 8: Deploy as API — Wrap model in a Flask/FastAPI endpoint. Input: user_id → Output: top 10 recommended movies with predicted ratings. Cache embeddings for fast inference.',
      ],
      code: `class NeuralCF(nn.Module):
    def __init__(self, num_users, num_items, embed_dim=64):
        super().__init__()
        self.user_emb = nn.Embedding(num_users, embed_dim)
        self.item_emb = nn.Embedding(num_items, embed_dim)
        self.user_bias = nn.Embedding(num_users, 1)
        self.item_bias = nn.Embedding(num_items, 1)
        self.mlp = nn.Sequential(
            nn.Linear(embed_dim * 2, 128), nn.ReLU(), nn.Dropout(0.3),
            nn.Linear(128, 64), nn.ReLU(), nn.Linear(64, 1),
        )
        self.global_bias = nn.Parameter(torch.tensor(3.5))

    def forward(self, user, item):
        u, i = self.user_emb(user), self.item_emb(item)
        dot = (u * i).sum(1, keepdim=True)
        mlp = self.mlp(torch.cat([u, i], dim=1))
        return (self.global_bias + self.user_bias(user)
                + self.item_bias(item) + dot + mlp).squeeze().clamp(1, 5)`,
    },
  ]

  // ═══ RENDER EACH PROJECT ═══
  fullProjects.forEach((proj) => {
    addPage()

    // Project header
    doc.setFillColor(...colors.cardBg)
    doc.roundedRect(margin - 2, y - 6, contentW + 4, 30, 3, 3, 'F')

    doc.setTextColor(...colors.title)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text(`Project ${proj.num}`, margin + 2, y + 2)

    doc.setTextColor(...colors.heading)
    doc.setFontSize(13)
    doc.text(proj.title, margin + 2, y + 12)

    doc.setTextColor(...colors.muted)
    doc.setFontSize(9)
    doc.text(`${proj.domain}  |  ${proj.difficulty}`, margin + 2, y + 20)
    y += 34

    // Goal
    doc.setTextColor(...colors.subheading)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('Goal', margin, y)
    y += 6
    doc.setTextColor(...colors.body)
    doc.setFontSize(9.5)
    doc.setFont('helvetica', 'normal')
    const goalLines = wrapText(proj.goal, contentW, 9.5)
    goalLines.forEach(line => {
      checkSpace(5)
      doc.text(line, margin, y)
      y += 4.5
    })
    y += 4

    // Key Concepts
    checkSpace(14)
    doc.setTextColor(...colors.subheading)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('Key PyTorch Concepts', margin, y)
    y += 6
    doc.setTextColor(...colors.step)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const conceptLines = wrapText(proj.concepts, contentW, 9)
    conceptLines.forEach(line => {
      checkSpace(5)
      doc.text(line, margin, y)
      y += 4.5
    })
    y += 4

    // Real-World Context
    checkSpace(14)
    doc.setTextColor(...colors.subheading)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('Real-World Context', margin, y)
    y += 6
    doc.setTextColor(...colors.body)
    doc.setFontSize(9.5)
    doc.setFont('helvetica', 'normal')
    const rwLines = wrapText(proj.realWorld, contentW, 9.5)
    rwLines.forEach(line => {
      checkSpace(5)
      doc.text(line, margin, y)
      y += 4.5
    })
    y += 6

    // Steps
    checkSpace(14)
    doc.setTextColor(...colors.subheading)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('Step-by-Step Guide', margin, y)
    y += 8

    proj.steps.forEach((step) => {
      checkSpace(20)

      // Step header (e.g., "Step 1:")
      const colonIdx = step.indexOf('—')
      const stepTitle = colonIdx > -1 ? step.slice(0, colonIdx + 1) : step.slice(0, 8)
      const stepBody = colonIdx > -1 ? step.slice(colonIdx + 1).trim() : step.slice(8).trim()

      doc.setTextColor(...colors.step)
      doc.setFontSize(9.5)
      doc.setFont('helvetica', 'bold')
      doc.text(stepTitle, margin + 2, y)
      y += 5

      doc.setTextColor(...colors.body)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      const lines = wrapText(stepBody, contentW - 4, 9)
      lines.forEach(line => {
        checkSpace(5)
        doc.text(line, margin + 4, y)
        y += 4.2
      })
      y += 4
    })

    // Code snippet
    if (proj.code) {
      checkSpace(40)
      y += 2
      doc.setTextColor(...colors.subheading)
      doc.setFontSize(11)
      doc.setFont('helvetica', 'bold')
      doc.text('Core Code', margin, y)
      y += 7

      doc.setFillColor(6, 8, 18)
      const codeLines = proj.code.split('\n')
      const codeHeight = codeLines.length * 4.2 + 10
      doc.roundedRect(margin, y - 4, contentW, codeHeight, 2, 2, 'F')

      doc.setTextColor(180, 200, 220)
      doc.setFontSize(8)
      doc.setFont('courier', 'normal')
      codeLines.forEach(line => {
        checkSpace(5)
        doc.text(line, margin + 4, y)
        y += 4.2
      })
      y += 8
    }
  })

  // ═══ FINAL PAGE ═══
  addPage()
  doc.setTextColor(...colors.title)
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.text('You Made It!', pageW / 2, 60, { align: 'center' })

  doc.setTextColor(...colors.heading)
  doc.setFontSize(12)
  doc.text('Now go build something amazing with PyTorch.', pageW / 2, 80, { align: 'center' })

  doc.setTextColor(...colors.muted)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  const tips = [
    'Start with Project 1 and work your way up.',
    'Don\'t just read the code — type it out yourself.',
    'When stuck, read the PyTorch docs and error messages carefully.',
    'Experiment! Change architectures, hyperparameters, and datasets.',
    'Join the PyTorch community on Discord and GitHub.',
  ]
  let tipY = 100
  tips.forEach((tip, i) => {
    doc.setTextColor(...colors.step)
    doc.text(`${i + 1}.`, margin + 20, tipY)
    doc.setTextColor(...colors.body)
    doc.text(tip, margin + 28, tipY)
    tipY += 10
  })

  doc.save('PyTorch_10_Projects_Guide.pdf')
}
