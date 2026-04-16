# ⚡ PreptoMeet

> Your AI meeting co-pilot. Turn any webpage into a strategic briefing in under 60 seconds.

Ever walked into a meeting unprepared? Or fumbled during an interview not knowing what to say? **PreptoMeet** fixes that. It reads the page you're viewing—company website, LinkedIn profile, Google Doc—and generates a tactical briefing instantly.

---

## ✨ What's Inside

- **Context Aggregation** — Scrapes the current page for meaningful content
- **Intent Detection** — Figures out why you're meeting
- **Question Prediction** — Anticipates what they'll ask
- **Strategy Engine** — Tells you how to position yourself
- **Opener Suggestions** — Gives you the perfect first line

Three modes: **Meeting**, **Interview**, **Sales**.

---

## 🏃 Quick Start

### Step 1: Load the Extension

```bash
# Just open Chrome and navigate to:
chrome://extensions/
```

1. Turn on **Developer mode** (top right)
2. Click **Load unpacked**
3. Select the `extension/` folder

### Step 2: Add Your API Key

1. Click the PreptoMeet icon in Chrome
2. Paste your [Google Gemini API key](https://aistudio.google.com/app/apikey)
3. Click **Save**

### Step 3: Use It

1. Open any relevant page (company site, LinkedIn, job posting)
2. Click the extension
3. Pick a mode (Meeting / Interview / Sales)
4. Hit **Generate Brief**

That's it. You'll get your strategy in seconds.

---

## 🎯 User Flow

```mermaid
flowchart LR
    A[User opens page] --> B[Click extension]
    B --> C[Select mode]
    C --> D[Hit Generate Brief]
    D --> E[AI analyzes page]
    E --> F[Strategic brief appears]
    
    style A fill:#00d4ff,color:#000
    style F fill:#7b2ff7,color:#fff
```

1. **Open the page** — Company site, LinkedIn profile, job listing, anything relevant
2. **Click the extension** — PreptoMeet icon in your toolbar
3. **Pick your mode** — Meeting, Interview, or Sales
4. **Generate** — One click, magic happens
5. **Read your brief** — Who they are, what they want, what to say, what to avoid

---

## 🧠 AI Flow

This is what happens under the hood:

```mermaid
flowchart TD
    subgraph Input
        A[Current webpage] --> B[Content scraper]
        B --> C[Extract: title, text, links]
    end
    
    subgraph Processing
        C --> D[Build prompt]
        D --> E[Join with master prompt]
        E --> F[Send to Gemini API]
    end
    
    subgraph Output
        F --> G[JSON response]
        G --> H[Parse & validate]
        H --> I[Render UI cards]
    end
    
    style Input fill:#1a1a2e,color:#fff
    style Processing fill:#16213e,color:#fff
    style Output fill:#0f3460,color:#fff
```

### The Prompt

```
You are an elite meeting strategist.

Analyze the provided context and generate:

1. WHO: Who is the person/company?
2. INTENT: Why this meeting exists
3. PRIORITIES: What matters most to them
4. RISKS: What could go wrong
5. OPPORTUNITIES: Where you can stand out
6. LIKELY QUESTIONS: 5 questions they might ask
7. STRATEGY: Your positioning and tone
8. OPENER: A natural opening line
9. DO NOT SAY: Anti-patterns to avoid

MODE: meeting | interview | sales
```

---

## 💡 Example Output

Here's what you'll see after generating a brief:

```
👤 WHO
Acme Corp — Series B SaaS, 50 employees, $10M ARR

🎯 INTENT
They're evaluating a data integration partner for their analytics platform

💎 PRIORITIES
• Technical feasibility
• Implementation timeline  
• Security compliance

❓ LIKELY QUESTIONS
• "How do you handle messy datasets?"
• "What's your onboarding timeline?"
• "Can you work with our existing stack?"
• "What's your pricing model?"
• "Who are your existing customers?"

💬 SUGGESTED OPENER
"Noticed you're scaling your analytics — curious how you're currently handling data from multiple sources?"

🚫 DO NOT SAY
• Generic ML buzzwords
• "We're similar to [competitor]"
• Dismissing their technical constraints
```

---

## ⚙️ Technical Details

| Component | Technology |
|-----------|------------|
| Extension | Chrome Manifest v3 |
| AI Model | Gemini 3 Flash Preview |
| API Call | REST directly from browser |
| Storage | Chrome localStorage |
| Context Window | ~8,000 characters |

### API Key

Get your free key at: [Google AI Studio](https://aistudio.google.com/app/apikey)

### Permissions

- `activeTab` — Read current tab
- `scripting` — Execute content scripts
- `storage` — Save API key locally

---

## 🚀 Modes

| Mode | Best For |
|------|----------|
| **Meeting** | Prep for calls with clients, partners, stakeholders |
| **Interview** | Job interviews, screening calls |
| **Sales** | Outbound calls, demos, negotiations |

Each mode adjusts the prompt for context-appropriate strategy.

---

## 🔧 Troubleshooting

**"API Key saved" but nothing happens?**
- Make sure you're using a valid Gemini API key
- Check your quota at [Google AI Studio](https://aistudio.google.com/)

**"Not enough content to analyze"?**
- The page might be behind login or be mostly images
- Try a different page with more text

**Extension won't load?**
- Ensure you're loading the `extension/` folder (not the root)
- Check Chrome shows no errors in the console

---

## 📁 Project Structure

```
PreptoMeet/
├── extension/
│   ├── manifest.json    # Extension config
│   ├── popup.html       # Main UI
│   ├── popup.css         # Styling
│   ├── popup.js         # Core logic
│   ├── content.js       # Page scraper
│   └── background.js    # Service worker
└── README.md           # This file
```

---

## 🤝 Contribute

Ideas? Issues? PRs welcome.

---

## 📜 License

MIT.

---

> *"The secret to getting ahead is getting started."* — Just click Generate 👆