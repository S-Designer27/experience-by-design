# Experience By Design

A dark editorial site for **EXD · Surya** — a Framer design studio. Built with React (CDN) + Babel standalone, no build step required.

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `experience-by-design`).
2. Unzip this folder and push the contents:

   ```bash
   cd experience-by-design
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/experience-by-design.git
   git push -u origin main
   ```

3. On GitHub → **Settings → Pages** → Source: `Deploy from branch` → Branch: `main` / `(root)` → Save.
4. Wait ~1 minute. Site is live at `https://YOUR_USERNAME.github.io/experience-by-design/Experience%20By%20Design.html`.

For a cleaner URL, rename `Experience By Design.html` → `index.html` before pushing.

## Project structure

```
Experience By Design.html      ← main entry (multi-file React app)
Experience By Design (standalone).html  ← single self-contained file (2.2MB, offline-capable)
tweaks-panel.jsx               ← in-page tweaks controls
src/                           ← React components (Hero, Phases, Approach, Build, Launch, Pricing, Footer, etc.)
assets/                        ← images
```

## Local preview

Just open `Experience By Design.html` in a browser — no build step.
For best results, serve it locally:

```bash
npx serve .
# or
python3 -m http.server
```

## Alternative hosts

- **Vercel / Netlify / Cloudflare Pages** — drag the folder onto their dashboard or connect the repo. No config needed.
- **Static file host** — just upload all files preserving structure.
