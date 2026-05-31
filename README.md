# Job Board

A React + Vite template, ready for development and one-click deployment to Vercel.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 5](https://vite.dev/)
- ESLint (flat config) with React + React Hooks + React Refresh plugins

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR       |
| `npm run build`   | Build for production into `dist/`        |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint on the project                |

## Project Structure

```
Job Board/
├── public/              # Static assets served as-is
│   └── vite.svg
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx         # App entry point
├── .gitignore
├── eslint.config.js
├── index.html           # Vite HTML entry
├── package.json
├── vercel.json          # Vercel deployment config (SPA rewrites)
└── vite.config.js
```

## Deploying to Vercel

This template is preconfigured for Vercel via `vercel.json`:

- `framework`: `vite`
- `buildCommand`: `npm run build`
- `outputDirectory`: `dist`
- SPA rewrite so client-side routes fall back to `index.html`

### Option 1 — Vercel Dashboard

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel will auto-detect Vite. Click **Deploy**.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel        # first deploy (preview)
vercel --prod # production deploy
```

## Notes

- Folder name contains a space (`Job Board`). The CLI handles this fine, but if you script it, remember to quote the path.
- Add environment variables in Vercel Project Settings → Environment Variables. In code they must be prefixed with `VITE_` to be exposed to the client.
