# Career Compass (frontend)
A student portal for finding internships and jobs. Final-year project.
Uses React, Vite, React Router, Lucide icons and plain CSS. All data is sample data; no real AI or login yet.

## Run in VS Code
1. Install Node.js (current LTS) from nodejs.org.
2. Unzip, then in VS Code choose File > Open Folder > `career-compass-frontend`.
3. Open Terminal > New Terminal and run `npm install`, then `npm run dev`.
4. Open the shown address (usually http://localhost:5173) in Chrome. Stop with Ctrl+C.

Build for release: `npm run build` (output in `dist/`).

## Folders
`src/pages` screens, `src/components` reusable parts, `src/data` sample data,
`src/services` API code, `src/styles` CSS, `docs` handover documents.

## Pages
All 10 pages work with sample data. Profile, settings and demo applications are saved in this browser
(never passwords). Match scores are a skill-overlap count, not AI.

## Connect the backend
Copy `.env.example` to `.env`, set the Spring Boot URL, restart `npm run dev`,
and call `apiRequest()` from `src/services/api.js`. Never put secrets in `.env`: it is visible in the browser.

## Upload to GitHub
Create an empty repository on github.com (no README), then run:

    git init
    git add .
    git commit -m "Stage 1: core app"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/career-compass-frontend.git
    git push -u origin main

Teammates: `git clone <url>`, `npm install`, `npm run dev`.

## Stage 3 pages
- **Find internships / Find jobs:** search by role, company or skill; filter by work mode and location; View details; apply with a short note (demo only, saved in this browser).
- **AI recommendations:** sample match scores from skill overlap with your profile. No AI is connected.
- **My applications:** search and filter by status. Statuses are sample values.

## Dark Mode
Use the sun/moon button in the top bar or Settings > Display. The choice is remembered in this browser.
