import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'

export default function RNNLesson({ accentColor, onComplete }) {
  return (
    <div>
      <p className="lesson-intro">
        <strong>Recurrent Neural Networks</strong> process sequential data — text, time series, audio —
        by maintaining a "memory" (hidden state) that carries information from previous steps.
        LSTMs and GRUs are improved versions that solve the vanishing gradient problem.
      </p>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          Why RNNs? The Problem with Regular Neural Nets
        </h2>

        <div className="concept-card">
          <h3>Sequential Data Needs Memory</h3>
          <p className="desc">
            Regular neural nets process each input independently — they have no concept of "before" or "after."
            But in language, order matters! "Dog bites man" and "Man bites dog" have the same words but very different meanings.
          </p>
          <p className="desc" style={{ marginTop: 12 }}>
            RNNs solve this by passing a hidden state from one step to the next, like passing a note in class.
            Each step reads the note (previous context) and the new input, then writes a new note for the next step.
          </p>

          <div className="real-world-box">
            <div className="label">🌍 Real-World Applications</div>
            <p>
              <strong>Language translation</strong> (reading English word by word, generating French),
              <strong>speech recognition</strong> (processing audio frames sequentially),
              <strong>stock prediction</strong> (each day's price depends on previous days),
              <strong>music generation</strong> (each note depends on what came before).
            </p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">
          <span className="dot" style={{ background: accentColor }} />
          RNN, LSTM, and GRU in PyTorch
        </h2>

        <div className="concept-card">
          <h3>Basic RNN</h3>
          <CodeBlock
            code={`import torch
import torch.nn as nn

# Simple RNN
# input_size: features per time step (e.g., word embedding size)
# hidden_size: size of the hidden state (the "memory")
# num_layers: stack multiple RNNs on top of each other
rnn = nn.RNN(input_size=128, hidden_size=256, num_layers=2, batch_first=True)

# Input: [batch_size, sequence_length, input_size]
x = torch.randn(32, 50, 128)  # 32 sentences, 50 words each, 128-dim embeddings

# Hidden: [num_layers, batch_size, hidden_size]
h0 = torch.zeros(2, 32, 256)  # Initial hidden state (2 layers)

output, hn = rnn(x, h0)
# output: [32, 50, 256] — hidden state at EVERY time step
# hn:     [2, 32, 256]  — final hidden state (last time step only)

print(f"Output (all steps): {output.shape}")
print(f"Final hidden:       {hn.shape}")

# To get just the LAST output (common for classification):
last_output = output[:, -1, :]  # [32, 256]
print(f"Last step output:   {last_output.shape}")`}
            output={`Output (all steps): torch.Size([32, 50, 256])
Final hidden:       torch.Size([2, 32, 256])
Last step output:   torch.Size([32, 256])`}
            filename="basic_rnn.py"
          />

          <div className="callout warning">
            <span className="callout-icon">⚠️</span>
            <div className="callout-content">
              <h4>Don't Use Basic RNN in Practice</h4>
              <p>
                Basic RNNs suffer from the <strong>vanishing gradient problem</strong> — they can't learn
                long-range dependencies. After ~10-20 time steps, gradients shrink to nearly zero.
                Always use LSTM or GRU instead!
              </p>
            </div>
          </div>
        </div>

        <div className="concept-card">
          <h3 style={{ color: '#4DABF7' }}>LSTM — Long Short-Term Memory (Most Popular)</h3>
          <p className="desc">
            LSTMs add "gates" that control what to remember, what to forget, and what to output.
            Think of it like a notebook: you can write new notes, erase old ones, and choose what to share.
          </p>
          <CodeBlock
            code={`# LSTM — the workhorse of sequence modeling
lstm = nn.LSTM(
    input_size=128,
    hidden_size=256,
    num_layers=2,
    batch_first=True,
    dropout=0.3,         # Dropout between layers (not applied to last layer)
    bidirectional=True,  # Process sequence in BOTH directions
)

x = torch.randn(32, 50, 128)

# LSTM has TWO hidden states:
# h0: hidden state (short-term memory)
# c0: cell state (long-term memory) — THIS is what makes LSTM special
num_directions = 2  # bidirectional
h0 = torch.zeros(2 * num_directions, 32, 256)
c0 = torch.zeros(2 * num_directions, 32, 256)

output, (hn, cn) = lstm(x, (h0, c0))
# Bidirectional doubles the output size!
print(f"Output: {output.shape}")  # [32, 50, 512] (256 forward + 256 backward)
print(f"Hidden: {hn.shape}")      # [4, 32, 256] (2 layers × 2 directions)

# Complete LSTM model for text classification
class SentimentClassifier(nn.Module):
    def __init__(self, vocab_size, embed_dim, hidden_dim, num_classes):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim)
        self.lstm = nn.LSTM(embed_dim, hidden_dim, num_layers=2,
                            batch_first=True, dropout=0.3, bidirectional=True)
        self.classifier = nn.Sequential(
            nn.Linear(hidden_dim * 2, 64),  # *2 for bidirectional
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(64, num_classes),
        )

    def forward(self, x):
        embedded = self.embedding(x)        # [batch, seq_len] → [batch, seq_len, embed_dim]
        output, (hn, cn) = self.lstm(embedded)
        # Use last hidden states from both directions
        last = torch.cat([hn[-2], hn[-1]], dim=1)  # [batch, hidden*2]
        return self.classifier(last)

model = SentimentClassifier(vocab_size=10000, embed_dim=128, hidden_dim=256, num_classes=3)
print(f"Parameters: {sum(p.numel() for p in model.parameters()):,}")`}
            output={`Output: torch.Size([32, 50, 512])
Hidden: torch.Size([4, 32, 256])
Parameters: 2,648,835`}
            filename="lstm.py"
          />

          <div className="real-world-box">
            <div className="label">🌍 Real-World Example</div>
            <p>
              The sentiment classifier above could power <strong>movie review analysis</strong>
              ("This film was incredibly boring" → Negative). Companies like Yelp and Amazon use similar
              models to analyze millions of customer reviews automatically.
            </p>
          </div>
        </div>

        <div className="concept-card">
          <h3>GRU — Gated Recurrent Unit (Simpler Alternative)</h3>
          <CodeBlock
            code={`# GRU — Like LSTM but simpler (2 gates instead of 3)
# Same API, just no cell state
gru = nn.GRU(input_size=128, hidden_size=256, num_layers=2,
             batch_first=True, dropout=0.3)

x = torch.randn(32, 50, 128)
h0 = torch.zeros(2, 32, 256)

output, hn = gru(x, h0)  # No cell state! Simpler.
print(f"GRU Output: {output.shape}")`}
            output={`GRU Output: torch.Size([32, 50, 256])`}
            filename="gru.py"
          />

          <div className="vs-box">
            <div className="label">⚖️ LSTM vs GRU vs Transformer</div>
            <p>
              <strong>LSTM</strong> — More parameters, better at very long sequences. Industry standard for time series.<br /><br />
              <strong>GRU</strong> — Faster to train, fewer parameters, similar performance. Good default for smaller datasets.<br /><br />
              <strong>Transformer</strong> — Parallel processing (not sequential), handles very long sequences, state-of-the-art for NLP. Use when you can (BERT, GPT). RNNs are still preferred for real-time streaming data (audio, sensor streams) where you can't see the future.
            </p>
          </div>
        </div>
      </div>

      <Quiz
        question="You're building a model to predict tomorrow's stock price from the last 30 days of data (price, volume, 10 technical indicators = 12 features per day). What's the correct input shape for an LSTM with batch_first=True and batch_size=64?"
        options={[
          "[64, 12, 30] — batch, features, days",
          "[64, 30, 12] — batch, sequence_length, features",
          "[30, 64, 12] — sequence, batch, features",
          "[12, 30, 64] — features, sequence, batch",
        ]}
        correctIndex={1}
        explanation="With batch_first=True, the shape is [batch, sequence_length, features]. You have 64 samples, each with 30 time steps (days), and 12 features per time step. Without batch_first, it would be [30, 64, 12] (option C)."
        accentColor={accentColor}
      />

      <button className="complete-btn" style={{ background: accentColor }} onClick={onComplete}>
        ✅ Mark Lesson Complete
      </button>
    </div>
  )
}
