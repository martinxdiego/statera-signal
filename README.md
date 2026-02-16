# Statera Signal — Monorepo (Marketing + App + API)

This zip contains:
- `marketing/` — **public landing page** (static, fast, MedTech-trust oriented)
- `app/` — your **platform frontend** (React/Vite + Tailwind)
- `api/` — your **platform backend** (Node/Express-like server from your project)
- `shared/` — shared types/routes/schema

## Why this structure?
To avoid mixing a lead-gen website with the product. This keeps the marketing site extremely clean and fast, while you keep building the platform in parallel.

---

## Run locally (Marketing)
Open `marketing/index.html` in your browser.
No install required.

---

## Deploy (Marketing) to Vercel
1. Create a new Vercel project
2. Import this repo
3. Set **Root Directory** to `marketing`
4. Deploy

Later: attach `staterasignal.com` to this project.

---

## Run locally (App + API)
This repository came from Replit; exact scripts may vary by template.
Start by installing dependencies at repo root:

```bash
npm install
```

Then inspect existing scripts in `package.json` and run the appropriate dev command.
Common patterns:
- `npm run dev`
- or separate client/server scripts if present

If you want, we can standardize scripts at root (recommended after first deploy).

---

## Deploy (App)
Recommended approach:
- Deploy `app/` to Vercel as a separate project (Root Directory: `app`)
- Deploy `api/` to Render/Railway/Fly.io (or migrate API to serverless later)

Then use:
- `staterasignal.com` → marketing
- `app.staterasignal.com` → platform

---

## Compliance note
Marketing site includes: “Engineering services only. Not a medical device. No medical advice.”
Keep product copy aligned (no clinical outcome claims unless you have approvals).

