# Beginner Home Fit

Minimal mobile-first React app for a 12-week beginner home strength plan.

השפה בממשק: עברית (UI מותאם לימין — RTL).

הפעלה מקומית (Windows / PowerShell):

```powershell
npm install
npm run dev
```

במידה ותרצו לבנות ולפרוס על Render:

```powershell
npm run build
npm start
```

Features:

- 12-week progressive plan
- Daily checklist, walk logging
- Guided Workout A/B pages
- Exercise detail pages with instructions
- Simple timers for planks/rest
- LocalStorage persistence (no login)

Tech:

- React + Vite
- Tailwind CSS

Local setup:

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

Build & preview:

```bash
npm run build
npm run preview
```

Deploy to Render:

- Create a new Web Service on Render.
- Connect your repo, set `npm install` and `npm run build` as build commands. Use `npm start` as the Start Command (the project includes a `start` script that serves the `dist` folder).
- Render will serve the built static site.

Git (initialize & push):

If you want to create a new repository and push this project, run:

```bash
git init
git add .
git commit -m "Initial commit - Beginner Home Fit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

Replace `<your-repo-url>` with your Git remote (e.g. `git@github.com:you/your-repo.git`).

Render notes: set the Build Command to `npm run build` and the Start Command to `npm start`.

Notes:

- All data is stored in LocalStorage under key `beginner-home-fit-v1`.
- Progression logic in `src/utils/progression.js`.
