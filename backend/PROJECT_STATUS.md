# Project status

## Done (Stage 1)
Project setup, all 10 routes, sidebar/navbar with mobile menu, Login, Dashboard,
sample data, `services/api.js`, README (VS Code, Chrome, GitHub steps).

Files: package.json, vite.config.js, index.html, .env.example, .gitignore,
src/{main,App}.jsx, components/{layout/Layout, common/ComingSoon, cards/OpportunityCard}.jsx,
pages/{Login,Dashboard}.jsx, data/sample{Students,Internships,Jobs}.js,
services/api.js, styles/{global,auth,dashboard}.css

## Done (Stage 2)
Register, Forgot password, Profile (edit/save/cancel), Settings.
New: components/forms/{Field.jsx,validators.js}, pages/{Register,ForgotPassword,Profile,Settings}.jsx,
services/{auth,profile,settings}Service.js, styles/profile.css
Edited: App.jsx, main.jsx, data/sampleStudents.js, README.md

## Done (Stage 3)
Internships, Jobs (search, filters, details, apply), Recommendations (skill-overlap scores), Applications.
New: pages/{Internships,Jobs,Recommendations,Applications}.jsx, components/common/ListingPage.jsx,
components/forms/ApplyForm.jsx, services/{jobService,matching}.js, data/sampleApplications.js, styles/jobs.css
Edited: App.jsx, main.jsx, OpportunityCard.jsx, sample job/internship data, README.md. Removed: ComingSoon.jsx

## Pending
- Stage 4: docs/API_CONTRACT.md, backend handover notes, final README, browser and mobile testing
- Known: Dashboard and navbar show the sample student; Dashboard application count does not update

## Resume in a new chat
Upload the latest ZIP and the original requirements, then say:
"Read PROJECT_STATUS.md and continue with the next stage without rewriting finished files."
Rules: JavaScript only, plain CSS, never store passwords or tokens.

## Verification (30 Dec 2026)
- Stage 3 code reviewed; all local imports compile and resolve with esbuild (packages external).
- NOT yet run: `npm install`, `npm run build`, browser and mobile testing (no package downloads in that environment).

## Done: Dark Mode (30 Dec 2026)
- Light is the default. Toggle in the navbar, in Settings > Display, and floating on the sign-in pages.
- Saved in localStorage key `cc_theme`. New: context/ThemeContext.jsx, components/common/ThemeToggle.jsx, styles/theme.css.
- Use the colour variables in theme.css for new styles.
- Tested in headless Chromium on all 10 routes at 1280px and 375px: toggle, refresh, default, contrast (4.5:1 on visible text), no sideways scroll,
  and Light Mode pixel-identical to before (new controls hidden for the comparison).
- Test limits: React 19 and temporary stand-ins for react-router-dom and lucide-react. `npm install`, `npm run build`
  and a check with the real packages are still pending.
