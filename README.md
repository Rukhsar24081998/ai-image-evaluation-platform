# AI Image Evaluation Platform

An internal web platform for **blind human evaluation** of AI-generated public health campaign images. It solves a common research problem: comparing image-generation models fairly without letting participant bias toward brand names influence scores. Raters only see **Image A**, **Image B**, and **Image C**; model identities are revealed only on the internal dashboard and leaderboard. The platform was built to run a structured evaluation of three AI models across four rural-India public health prompts, then present the real Google Forms results in a clear, decision-ready interface for researchers and product teams.

---

## 📊 Project at a Glance

| Metric | Value |
|--------|-------|
| Participants | 12 |
| AI Models | 3 |
| Evaluation Prompts | 4 |
| Images Evaluated | 12 |
| Evaluation Criteria | 5 |
| Total Ratings Collected | 720 |
| Winner | Gemini 3.1 Flash Image |

---

## ✨ Features

- **Blind AI image evaluation** — participants rate Image A / B / C with model names hidden
- **Side-by-side comparison** — three aligned evaluation cards per prompt
- **Five evaluation metrics** — 1–5 star ratings for quality, adherence, authenticity, clarity, and suitability
- **Best image selection** — per-prompt “best match” choice with optional comments
- **Full-screen image inspection** — click any image to open a lightbox with previous/next navigation
- **Interactive dashboard** — KPIs, overall and prompt-wise comparison charts, recent winners, and comments
- **Leaderboard** — ranked model scores with per-metric breakdown
- **Real evaluation data** — aggregates derived from Google Forms CSV responses (not placeholder scores)
- **Responsive UI** — works across desktop and mobile layouts

---

## 🔄 Evaluation Workflow

```text
Prompt Design
     ↓
AI Image Generation
     ↓
Blind Image Assignment (A / B / C)
     ↓
Human Evaluation
     ↓
Google Forms
     ↓
CSV Analysis
     ↓
Dashboard & Leaderboard
```

---

## 📏 Evaluation Criteria

Each image is scored on a **1–5 scale** across five criteria:

| Metric | What it measures |
|--------|------------------|
| **Overall Quality** | Visual quality, composition, and overall craft |
| **Prompt Adherence** | How faithfully the image matches the requested prompt |
| **Authenticity** | Believable representation of a rural Indian context |
| **Clarity of Message** | How clearly the health message is communicated |
| **Suitability for Rural Public Health Awareness** | Fit for use in a real rural public health campaign |

---

## 🤖 AI Models Evaluated

| Model | Company |
|-------|---------|
| GPT Image 1 | OpenAI |
| Gemini 3.1 Flash Image | Google |
| Gemini 2.5 Flash Image | Google |

**Blind mapping used in the study** (same for all four prompts):

| Blind label | Model |
|-------------|-------|
| Image A | GPT Image 1 |
| Image B | Gemini 3.1 Flash Image |
| Image C | Gemini 2.5 Flash Image |

---

## 🏆 Results

Gemini 3.1 Flash Image (Image B) was the overall winner, with the highest average score and all four prompt wins. Prompt 4 had a **6–6 participant vote tie** between Image B and Image C; Image B was awarded the win based on the higher overall average evaluation score (4.10 vs 4.02).

### Leaderboard

| Rank | Model | Average Score | Quality | Prompt Adherence | Authenticity | Clarity | Suitability | Prompt Wins |
|------|-------|---------------|---------|------------------|--------------|---------|-------------|-------------|
| 1 | Gemini 3.1 Flash Image | **4.31** | 4.29 | 4.21 | 4.38 | 4.33 | 4.35 | 4 |
| 2 | Gemini 2.5 Flash Image | 3.81 | 3.88 | 3.83 | 3.81 | 3.83 | 3.71 | 0 |
| 3 | GPT Image 1 | 3.44 | 3.50 | 3.44 | 3.56 | 3.48 | 3.21 | 0 |

### Prompt-wise average scores

| Prompt | GPT Image 1 | Gemini 2.5 | Gemini 3.1 |
|--------|-------------|------------|------------|
| P1 · Shop scene | 3.62 | 4.02 | **4.48** |
| P2 · Health effects | 3.62 | 3.50 | **4.30** |
| P3 · Motivational | 3.03 | 3.72 | **4.37** |
| P4 · COTPA warning | 3.48 | 4.02 | **4.10** |

---

## 📈 Dashboard

The dashboard (`/`) presents the completed study results:

- **KPI cards** — participants, models, prompts, and total ratings collected (720)
- **Overall comparison** — average score chart across the three models
- **Prompt-wise comparison** — grouped bars for each prompt and model
- **Recent evaluation summary** — winning image and vote counts per prompt
- **Participant comments** — anonymized qualitative feedback
- **Leaderboard** (`/leaderboard`) — ranked table with medal styling and metric columns

---

## 📁 Folder Structure

```text
ai-image-eval-platform/
├── data/
│   └── raw/
│       ├── AI Image Evaluation for Rural Public Health Awareness Campaigns in India (Responses).csv
│       └── Image details as per prompt.csv
├── public/
│   └── assets/
│       ├── prompt1/
│       │   ├── image-a.png
│       │   ├── image-b.png
│       │   └── image-c.png
│       ├── prompt2/
│       │   ├── image-a.png
│       │   ├── image-b.png
│       │   └── image-c.png
│       ├── prompt3/
│       │   ├── image-a.png
│       │   ├── image-b.png
│       │   └── image-c.png
│       └── prompt4/
│           ├── image-a.png
│           ├── image-b.png
│           └── image-c.png
├── scripts/
│   └── gen_placeholders.py
├── src/
│   ├── app/
│   │   ├── evaluate/
│   │   │   └── page.tsx
│   │   ├── leaderboard/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── evaluation/
│   │   ├── layout/
│   │   └── leaderboard/
│   ├── data/
│   │   ├── blindMapping.ts
│   │   ├── evaluationResults.ts
│   │   ├── models.ts
│   │   ├── placeholderData.ts
│   │   └── prompts.ts
│   ├── hooks/
│   │   └── useEvaluationForm.ts
│   ├── lib/
│   │   ├── chartUtils.ts
│   │   ├── constants.ts
│   │   └── imageLoader.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── format.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

---

## 🛠 Tech Stack

| Concern | Technology |
|---------|------------|
| Framework | Next.js 15 (App Router) |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |
| Linting | ESLint (eslint-config-next) |

---

## 🚀 Installation

**Prerequisites:** Node.js 18.18+ (Node 20+ recommended) and npm.

```bash
# Clone the repository
git clone https://github.com/<your-username>/ai-image-eval-platform.git
cd ai-image-eval-platform

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Page |
|-------|------|
| `/` | Dashboard |
| `/evaluate` | Participant evaluation |
| `/leaderboard` | Model leaderboard |

```bash
# Lint
npm run lint

# Production build
npm run build
npm run start
```

---

## 🗂 Project Structure

| Path | Purpose |
|------|---------|
| `src/app` | Next.js App Router pages and root layout (Dashboard, Evaluate, Leaderboard) |
| `src/components` | UI building blocks — common primitives, dashboard, evaluation, layout, leaderboard |
| `src/data` | Static study content: models, prompts, metrics, blind mapping, and aggregated results |
| `src/hooks` | Client state for the participant evaluation form |
| `src/lib` | App helpers — navigation constants, image path resolution, chart utilities |
| `src/types` | Shared TypeScript domain types |
| `public/assets` | Blind evaluation images (`promptN/image-{a,b,c}.png`) |
| `data/raw` | Source Google Forms CSV exports used to compute dashboard results |

---

## 🖼 Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Evaluation Page

![Participant Evaluation](docs/screenshots/evaluation.png)

### Leaderboard

![Leaderboard](docs/screenshots/leaderboard.png)

---

## 🔮 Future Improvements

- Persist evaluations in a database and compute aggregates live
- Add authentication and role-based access (participant vs. researcher)
- Wire dashboard filters to re-slice charts and tables
- Implement real report export (CSV / PDF)
- Expand to more AI models and larger participant studies
- Add advanced analytics (per-image drill-down, confidence intervals, inter-rater agreement)
- Automated tests and CI

---

## 📄 License

MIT License

---

## 👤 Author

**Rukhsar Khan**

Aspiring Product Manager | AI Product Builder

- **GitHub:** [https://github.com/Rukhsar24081998](https://github.com/Rukhsar24081998)
- **LinkedIn:** [https://www.linkedin.com/in/rukhsar-khan-1a8382120/](https://www.linkedin.com/in/rukhsar-khan-1a8382120/)
