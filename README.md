# EduAgent AI Tutor

A TypeScript web application with an Express API and a Vite frontend. Two tutor roles explain a question and provide practical examples. The example role receives the explanation as context.

## Quick start (Windows, macOS, Linux)

Install Node.js 22 or newer LTS and Git. In a terminal:

```sh
git clone https://github.com/josephjilovec/EduAgent-AI-Tutor.git
cd EduAgent-AI-Tutor/backend
npm install
npm run build
npm start
```

In a second terminal, from the cloned repository:

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 and send a question. With no key, the API runs a **scripted demo**: two labelled sample replies, not genuine AI answers. Check http://localhost:3000/health for the mode.

## Enable real Gemini answers

Copy `backend/.env.example` to `backend/.env` (PowerShell: `Copy-Item .env.example .env`; bash: `cp .env.example .env`). Obtain your own Gemini API key from https://aistudio.google.com/apikey. Set `GEMINI_API_KEY` and `DEMO_MODE=false`, restart the backend. Use a model supported by your account; the default is `gemini-3.5-flash-lite`. API usage may incur charges. Never commit the key. Questions and conversation history are transmitted to Google only in Gemini mode. This is a learning aid, not an authoritative source.

Backend binds to loopback by default. Change `HOST` only intentionally; authentication, HTTPS and deployment safeguards are required before public hosting. To use another backend URL, create frontend/.env with `VITE_API_URL=http://localhost:3000`; align backend CORS with the exact frontend origin.

## Verify

```sh
cd backend
npm test -- --runInBand
npm run build
cd ../frontend
npm run build
```

Tests cover message validation and real HTTP requests to the keyless API. To verify live Gemini, set your own key and ask a question; check that two non-demo messages appear. Provider access and billing are not covered by offline tests.

If the browser cannot reach the API, check both terminals and http://localhost:3000/health. A provider error indicates that your key, selected model, quota or network needs attention.

MIT license.
