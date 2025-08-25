# AI-Powered Dashboard (Full-Stack)

A production-ready starter for an AI-enhanced analytics dashboard.

## Stack
- **Frontend**: React + Vite + TypeScript + TailwindCSS + Recharts
- **Backend**: Node.js + Express + TypeScript
- **AI**: Optional OpenAI integration (falls back to a mock responder if no key)
- **Features**: KPI cards, time-series chart, data table, anomaly detection, forecasting, chat assistant

## Quickstart

### 1) Prerequisites
- Node 18+ and npm
- (Optional) OpenAI API key for AI chat

### 2) Install
```bash
cd backend && npm install && cd ../frontend && npm install
```

### 3) Configure
Copy `.env.example` to `.env` in **backend** and set values:
```bash
cd backend
cp .env.example .env
# set OPENAI_API_KEY if you have one
```

### 4) Run dev (two terminals)
**Terminal A (backend)**:
```bash
cd backend
npm run dev
```
**Terminal B (frontend)**:
```bash
cd frontend
npm run dev
```

Frontend runs on http://localhost:5173 and backend on http://localhost:4000

### 5) Build & Prod
```bash
# backend
cd backend
npm run build
npm run start

# frontend
cd ../frontend
npm run build
npm run preview
```

## Structure
```
ai-powered-dashboard/
├── backend/            # Express API (TS)
│   ├── src/
│   │   ├── index.ts
│   │   ├── routes/
│   │   │   ├── metrics.ts
│   │   │   ├── forecast.ts
│   │   │   ├── anomaly.ts
│   │   │   └── chat.ts
│   │   └── services/
│   │       ├── forecast.ts
│   │       ├── anomaly.ts
│   │       └── ai.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
└── frontend/           # React + Vite + Tailwind
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── index.css
        ├── components/
        │   ├── KpiCard.tsx
        │   ├── TimeseriesChart.tsx
        │   ├── DataTable.tsx
        │   └── ChatPanel.tsx
        └── lib/api.ts
```

---

### API Endpoints
- `GET /api/metrics` – sample KPIs, table data, and time series
- `POST /api/forecast` – returns simple forecast for provided timeseries
- `POST /api/anomaly` – flags anomalies by z-score
- `POST /api/ai/chat` – AI assistant (OpenAI if `OPENAI_API_KEY` present, otherwise mock)
