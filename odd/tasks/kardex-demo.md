# Kardex Académico USFQ demo

## Objective
Ship a static React demo that reproduces the official USFQ kardex page in `reference.html`, plus the eight curriculum-screen semester blocks, with demo login and a production build.

## Problem
The workspace only had a misplaced curriculum export. The visual source of truth is `reference.html`. Official course rows, period blocks, and totals must be extracted from that file, not invented.

## Why
The demo has to look like the original light kardex and compile for a free Vercel deploy.

## Scope
- Vite + React 18 + React Router 6 + Bootstrap 5, JavaScript only.
- Login demo, protected `/kardex`, logout.
- Tab 1 and tab 2 cloned from `reference.html`.
- Third tab for the eight curriculum-screen blocks.
- README with local run, Vercel deploy, demo credentials, and non-official notice.

## Constraints
- Do not delete or overwrite `reference.html`.
- No backend, database, or external APIs.
- No dark mode, green circular checks, or the word "Pendiente".
- In-progress grades render as a red asterisk; origin/status is "En Progreso".

## Checklist
- [x] T1 Extract official kardex data from `reference.html` into `src/data/kardexData.js`.
- [x] T2 Add the eight curriculum blocks in `src/data/curriculumScreensData.js`.
- [x] T3 Scaffold Vite, routes, auth, and kardex views in the original light style.
- [x] T4 Verify `npm run build` and record the result.
- [x] T5 Apply the updated rules: original dark scale navbar, remove the curriculum tab, keep real kardex rows.

## Route
Inline. The data had to be parsed from `reference.html`, and the acceptance gate was a verified build in the same turn. The runtime writer is background-only and could not close that gate.

## Acceptance
- Build succeeds.
- Login requires `@estud.usfq.edu.ec` and a password of at least 6 characters.
- `/kardex` is session-gated.
- Course search filters materia, nombre, NRC, or período.
- Curriculum pending rows use a red `*` and "En Progreso".

## Progress
All four tasks are done. Extraction found 83 course rows, 11 period blocks (202310–202620), 9 period-total rows, and summary 61/55/98.00/84.00/3.27.

## Verification
- `npm run build`: success, vite v6.4.6, 46 modules, no errors or warnings.
- `npm run dev`: Vite ready at http://localhost:5173/ in 168 ms, then stopped.
- T5 `npm run build`: success, vite v6.4.6, 44 modules, no errors or warnings.
- Receipt-driven development is off globally, so no native review was started.

## Delivery
`ask-on-risk`. The extracted transcript plus the UI is one coherent demo and naturally exceeds the 400-line planning heuristic. It stays one work unit because splitting the generated rows from the views that render them does not leave a working app. PR slicing is deferred until a pull request is requested.

## Next step
None for the build. Deploy is a human step: push to GitHub and import the repo in Vercel.

## Commit
`7fe8f79c2ae4b5d166d7a3e026fa338a11ee725c` on `feature/kardex-demo`: `feat: add static USFQ kardex demo`.
