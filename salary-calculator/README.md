# French Gross-to-Net Salary Calculator

A calculator for French gross-to-net salary conversions for **cadres** (managers/professionals) in the private sector, using 2025 tax and contribution rates.

## Features

- Converts gross salary to net pay after French social contributions and income tax
- Applies official DGFiP "taux neutre" (neutral withholding rate) automatically
- Provides itemized breakdown of all deductions
- Covers: PASS, cotisations salariales, CSG/CRDS reintegration

**Scope**: Cadres only (non-cadres, fonctionnaires, and freelancers not supported). CDI contracts only.

---

## Prerequisites

- Python 3.9 or higher
- Node.js 18 or higher
- npm (comes with Node.js)

---

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd salary-calculator/backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd salary-calculator/frontend
npm install
```

### 2. Start Both Servers

You **must** run both simultaneously in separate terminal windows.

**Terminal 1 — Backend (FastAPI on port 8000):**
```bash
cd salary-calculator/backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 — Frontend (React/Vite on port 5173):**
```bash
cd salary-calculator/frontend
npm run dev
```

### 3. Open the App

Once both servers are running, open your browser to:

**http://localhost:5173**

Enter a gross salary and see the net pay breakdown instantly.

---

## Architecture

- **Backend** (`salary-calculator/backend/`): FastAPI server
  - `calculator.py` — Core calculation logic and 2025 French tax/contribution rates (single source of truth)
  - `main.py` — Exposes `POST /api/calculate` endpoint
  - `models.py` — Pydantic schemas (request/response)

- **Frontend** (`salary-calculator/frontend/`): React + Vite
  - `src/api.js` — Calls `/api/calculate` (proxied to backend during dev)
  - `src/App.jsx` — Main UI component
  - Vite dev server automatically proxies `/api` to `localhost:8000`

---

## Development

### Run Tests

From `salary-calculator/backend/`:
```bash
pytest
```

### API Documentation

With the backend running, visit:

**http://localhost:8000/docs**

Interactive API docs with request/response examples.

---

## Troubleshooting

**Q: "Connection refused" or "Cannot reach /api"**
- Both servers must be running. Check that both terminal windows show "ready" or "running" messages.

**Q: Port 8000 or 5173 already in use**
- Kill the process on that port or pass a different port: `--port 9000` for backend, or edit `vite.config.js` for frontend.

---

## License

[Specify license if applicable — e.g., MIT, GPL, etc.]
