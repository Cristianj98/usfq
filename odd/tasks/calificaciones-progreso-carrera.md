# Ver Calificaciones and Progreso en 1ra y 2da Carrera

## Objective
Rebuild the Banner "Ver Calificaciones" page and the CAPP "Progreso en 1ra y 2da Carrera" page from the latest captured HTML (`capturas/ver_calificaciones/calificaciones del alumno.txt` and `capturas/progreso_1ra_2da_carrera/EvaluacioncappLista-capp.txt`), reachable from the Banner dashboard. Selecting "Segunda Carrera" on the CAPP page must open a modal stating that the student's information does not exist.

## Problem
The current Banner dashboard shows "Ver Calificaciones" as an inert visual link and sends "Progreso en 1ra y 2da Carrera" to the external CAPP login. Both screens are missing from the demo even though the user supplied real HTML captures for them.

## Why
The user wants the academic portal replica to cover the two academic links students use, with the same visual density and data as the real captures, while keeping the demo student identity and session flow.

## Scope
- Add `/calificaciones` built from the Banner student grades capture.
- Add `/progreso-carrera` built from the Vue CAPP results capture.
- Wire the two Banner dashboard service links to those routes.
- On `/progreso-carrera`, choosing "Segunda Carrera" in "Tipo de CAPP" opens a modal explaining that the student's information does not exist.
- Keep logout on both screens clearing `usfq_session` and returning to `/login`.

## Constraints
- Keep identity `María Jose Barona Marcial`, code `00336816` everywhere; never show the captured `Eimy Saraleth Manya Urquizo`.
- Keep existing kardex views, classes, grades, tabs, and dark navbar untouched.
- Keep the session gate (`RequireAuth`) for new routes.
- No backend; data is baked from the captures into JS modules.
- Do not read `capturas/` at runtime (they are gitignored).
- Images bound to the session (student photo) use CSS/initials placeholders, not external URLs.
- UI copy comes from the captures, in Spanish. Code comments in English.
- No test runner; verify with `npm run build` plus data/identity checks.

## Captures (read-only reference, gitignored)
- `capturas/ver_calificaciones/calificaciones del alumno.txt` — Banner StudentSelfService "Calificaciones del alumno"
- `capturas/progreso_1ra_2da_carrera/EvaluacioncappLista-capp.txt` — USFQ Vue app "Resultados de Evaluación CAPP"

## Capture facts
- Calificaciones: selected term "Segundo Semestre 2024/2025", level "Grado"; PGA summary: Periodo seleccionado 3,3333, Institucional 3,2651, Transferencia -, Global 3,2651; Currículo principal: Nivel Grado, Escuela Ciencias de la Salud, Grado Odontólogo/a, Programa ODONTOLOGÍA; 9 course accordions with final/partial grades, campus, hours, quality points, NRC; search placeholder "Título del curso o código de materia".
- CAPP: dark `bg-negro-escamas` navbar "Resultados de Evaluación CAPP"; form with Nombre, Tipo de CAPP (Primera Carrera / Segunda Carrera / Última Ejecución), Cursos faltantes checkbox, Ejecutar button; student info (Colegio Ciencias de la Salud, Carrera ODONTOLOGÍA, Campus Cumbayá, Estatus Activo, attributes C16 and RSRV); execution detail (Código 1ODT, CAPP 57, 04-DIC-2026 08:46:26, periods 202610); progress 117 requirements, 50 approved 42.74%, 20 in progress 17.09%, 47 missing 40.17%; 17 groups, 117 rows, total 108.00; statuses 50 Cumple, 20 En progreso, 47 No cumple; captured warning about repeating D courses; dynamic date footer.

## Delivery
- Branch: `feature/calificaciones-progreso-carrera`.
- Delivery strategy: `feature-branch-chain` (cached from the previous feature); this feature is delivered as work-unit commits and merged to `main` for Vercel, as previous slices were.
- Forecast: about 1000 authored changed lines including baked data; generated data files are excluded from the authored-line heuristic.

## Checklist
- [x] T1 Bake `src/data/gradesData.js` and `src/data/cappData.js` from the captures with identity replacement and no runtime capture dependency. Route: inline mechanical extraction. Evidence: `e232a7a` (9 courses; 17 CAPP groups, 117 rows, 50/20/47 statuses, total 108.00).
- [x] T2 Build `/calificaciones` (`src/routes/Calificaciones.jsx`) and its styles: Banner header/breadcrumb, term/level controls, PGA/Currículo carousel with "Ver detalles" modals, search, 9 expandable courses, footer, logout. Route: delegated to writer (2+ non-trivial files; mapping/design). Evidence: `35baa9c`.
- [x] T3 Build `/progreso-carrera` (`src/routes/ProgresoCarrera.jsx`) and its styles: CAPP navbar, filter form, Segunda Carrera modal, student/execution details, progress donut, 17 groups/117-row table with statuses, total, warning, date footer, logout. Route: delegated to writer (2+ non-trivial files; mapping/design). Evidence: `35baa9c`.
- [x] T4 Wire routes in `src/App.jsx` and dashboard actions in `src/routes/Dashboard.jsx`. Route: same delegated writer (small cross-file wiring). Evidence: `35baa9c`.
- [x] T5 Verify: `npm run build`, data counts (9 courses; 117 CAPP rows, 17 groups, 50/20/47 statuses, total 108.00), no `Eimy` or `smanyau` in `src/`, session logout, and parent spot check. Route: inline bounded verification. Evidence: build `✓ built in 1.02s`; data counts match; identity grep clean; parent SSR smoke render passed.

## Acceptance
- Dashboard "Ver Calificaciones" opens `/calificaciones`; "Progreso en 1ra y 2da Carrera" opens `/progreso-carrera`.
- `/calificaciones` matches the capture structure and shows the 9 captured courses, PGA values, curriculum card, filters, accordion details, and search.
- `/progreso-carrera` matches the capture structure and shows student info, execution summary, progress percentages/counts, all 117 rows in 17 groups, status icons, total 108.00, warning, and date footer.
- Choosing "Segunda Carrera" opens a modal with the message that the student's information does not exist; closing it returns the selector to Primera Carrera.
- Both pages block unauthenticated access and logout returns to `/login`.
- `npm run build` succeeds and `src/` contains no captured student name.

## Follow-up 1 — align both screens with `kardexData.js` (user request)
The first delivery baked the captured HTML data (with identity replaced). The user asked to align all data to the existing academic kardex record (`src/data/kardexData.js`, 111 courses, 68 approved, 43 pending, 15 periods, declared GPA 3.23, total 178.00 credits).

Decisions:
- `gradesData.js`: 15 terms from `kardexData.periods`; per-term courses use kardex `materia/curso/nombre/nota/pending/nrc/creditos`; subject code `MATERIA CURSO, créditos`; final grade = kardex `nota` (`*` for pending); partial grade, quality points, detailed comments unavailable → `—` or empty. Default term `202310`. PGA summary: Periodo seleccionado `—` (kardex periodTotals gpaSem), Institucional `3.23`, Transferencia `0.00`, Global `3.23` (from kardex `summary`). Period modal details use `periodTotals` (intentadosSem, aprobadosSem, gpaSem, acumulados).
- `cappData.js`: 15 groups named by kardex period title; 111 rows from kardex periods/courses; status: kardex `pending` → `info` / "En progreso", otherwise `success` / "Cumple" (project `curriculumScreensData` treats `*` pending as "En Progreso"); `nota` = kardex `nota`; `notaRequerida` unavailable → empty; credits from kardex `courses.creditos`; total `178.00`; progress: 111 requisitos, 68 aprobados 61.26%, 43 en progreso 38.74%, 0 faltantes 0.00%. Capture-only groups ELECTIVAS/OPTATIVAS and REQUISITOS DE GRADO dropped (not in kardex). Execution metadata (1ODT, CAPP 57, 04-DIC-2026 08:46:26, 202610) stays as CAPP run metadata.
- `Calificaciones.jsx`: period select drives `terms` from kardex data; courses and PGA period modal details come from the selected term; reset expanded row on term change.
- `ProgresoCarrera.jsx` unchanged (data shape preserved; empty notaRequerida renders empty).

Checklist:
- [x] T6 Rebuild `src/data/gradesData.js` from `kardexData.js`. Route: delegated writer. Evidence: uncommitted writer work verified; 15 terms, 111 courses, default `202310` with 9 courses, GPA `—/3.23/0.00/3.23`.
- [x] T7 Rebuild `src/data/cappData.js` from `kardexData.js`. Route: same writer. Evidence: 15 groups, 111 rows, 68 success / 43 info / 0 danger, total `178.00`, progress `61.26% / 38.74% / 0.00%`; `ProgresoCarrera.jsx` untouched.
- [x] T8 Update `src/routes/Calificaciones.jsx` for the per-term data shape. Route: same writer. Evidence: select maps `terms` by `code`, courses and `gpaDetails` follow the selected term, expanded row resets on term change.
- [x] T9 Verify build, aligned data counts (15 terms, 111 CAPP rows, 68/43/0, total 178.00, 61.26/38.74/0.00), identity grep, SSR smoke. Route: inline bounded verification + parent spot check. Evidence: build `✓ built in 1.07s`; node cross-check PASS against kardex; SSR smoke passed; identity and stale-capture greps clean.

## Follow-up 2 — client table for Primer Semestre 2025-2026 only (user request)
User supplied the client's 9-row table and asked that it appear in `/calificaciones` under period "Primer Semestre 2025-2026", and that only that period appear in Ver Calificaciones.

Table (MATERIA | TÍTULO DEL CURSO | CALIFICACIÓN APROBADA | CALIFICACIÓN OBTENIDA | NRC | CRÉDITOS):
- ODT 3301, 1 | Clínica integral 1 | B | A | 9360 | 1.00
- ODT 3102, 2 | Oclusión 1 | B | A | 8561 | 1.00
- ODT 3122, 2 | Estética dental | B | A | 0972 | 1.00
- ODT 3347, 1 | Medicina interna | B | B | 5610 | 3.00
- ODT 3904, 2 | Clínica de Operatoria 1 | B | A | 4430 | 2.00
- ODT 4006, 1 | Emergencias de endodoncia 1 | B | B | 2172 | 2.00
- ODT 3208, 1 | Clínica de Periodoncia 1 | B | A | 6601 | 2.00
- ODT 3502, 1 | Cirugía y Traumatología oral | B | B | 8719 | 1.00
- ODT 3673, 2 | Clínica de diagnóstico | B | A | 7439 | 2.00

Decisions:
- Keep established demo identity María Jose Barona Marcial / 00336816 and existing header, breadcrumb, PGA/Currículo carousel, nivel select and footer; only the grades table data and period list change.
- `gradesData.js`: single term `{ code: "202510", label: "Primer Semestre 2025-2026" }` (only option in Periodo select, defaultTermCode "202510"), with 9 courses carrying the table values; keep PGA summary types (`—`, `3.23`, `0.00`, `3.23`) and period `gpaDetails` from kardex `periodTotals` 202510 (15.00/15.00/—/85.00/82.00/—; credits sum matches 15.00).
- `Calificaciones.jsx`: replace the course accordion with a responsive table with columns MATERIA | TÍTULO DEL CURSO | CALIFICACIÓN APROBADA | CALIFICACIÓN OBTENIDA | NRC | CRÉDITOS; keep "Trabajo del curso" heading, search (filters by subject/title), empty message and footer; remove accordion state.
- `ProgresoCarrera.jsx` and `cappData.js` stay kardex-aligned, untouched.

Checklist:
- [x] T10 Rebuild `src/data/gradesData.js` with only the 2025-2026 period and 9 table rows. Evidence: 1 term `202510` labeled `Primer Semestre 2025-2026`, 9 exact rows, credits 15.00, GPA summary unchanged.
- [x] T11 Render the 6-column table in `src/routes/Calificaciones.jsx` and style under `.cg-` in `src/styles/custom.css` if needed. Evidence: responsive Bootstrap table with exact headers; `.cg-table` scoped block added; accordion state removed.
- [x] T12 Verify build, single option "Primer Semestre 2025-2026", 9 rows exact values, no other terms, identity grep, SSR smoke. Evidence: `npm run build` OK `✓ built in 1.12s`; node data check PASS; SSR smoke 9 rows/headers/single term/pass; identity clean.

## Progress
Follow-up 1 complete:

- T1 data baked in `e232a7a`: 9 courses; 17 CAPP groups, 117 rows (50 Cumple / 20 En progreso / 47 No cumple), total 108.00.
- T2–T4 implemented in `35baa9c` by one bounded writer: `Calificaciones.jsx` (Banner header, breadcrumb, Periodo/Nivel selects, PGA/Currículo carousel with "Ver detalles" modals, accent-insensitive search, 9-course accordion, footer), `ProgresoCarrera.jsx` (dark `bg-negro-escamas` navbar with initials avatar and Salir, beige filter bar with Tipo de CAPP and Cursos faltantes, Segunda Carrera modal "La información del alumno no existe." resetting to Primera Carrera on close, student/execution details, SVG donut 117/50-42.74%/20-17.09%/47-40.17%, ODONTOLOGÍA table with 17 groups and 117 rows, Total 108.00, warning, dynamic Spanish date footer), Dashboard links `/calificaciones` and `/progreso-carrera`, `RequireAuth` routes in `App.jsx`, scoped `.cg-`/`.capp-` CSS.
- Accepted scope notes: the gear menu items on `/calificaciones` are visual only (same as capture, no extra popups); "Ejecutar" re-applies the currently selected filter and is guarded for Segunda Carrera; the donut is a full ring instead of the capture's half chart.

## Verification
- `npm run build`: `✓ 56 modules transformed`, `dist/assets/index-CZ93vh3N.css 260.70 kB`, `dist/assets/index-lEwZrhLL.js 393.07 kB`, `✓ built in 1.02s`.
- Data: `courses 9 groups 17 rows 117 statuses 50 20 47 total 108.00`.
- `grep -rn "Eimy\|smanyau" src`: no matches.
- Parent SSR smoke render of both routes (react-dom/server, localStorage session mocked): title, GPA values, curriculum data (slide 2), 9 course titles, search placeholder, CAPP navbar/student/execution/progress values, 17 groups, 117 status badges, Total 108.00, warning, date footer, CAPP select options and donut all present; no captured identity leak.
- No test runner exists; SSR smoke and build are the verification of record.

### Follow-up 1 verification
- `npm run build`: `✓ 56 modules transformed`, `dist/assets/index-CZ93vh3N.css 260.70 kB`, `dist/assets/index-CUQY4K7m.js 427.78 kB`, `✓ built in 1.07s`.
- Node cross-check against `kardexData.js`: `DATA PASS: 15 terms, 111 courses, 15 groups, 111 rows, 68 43 0 total 178.00`; every term course and CAPP row matches kardex nota/period/credits/title/pending; default term 202310 has 9 courses.
- `grep -rn "Eimy\|smanyau" src`: no matches.
- Stale capture data grep (`Historia del Arte 2`, `MED 2011`, `42.74%`, `17.09%`, `40.17%`) in the new routes/data: no matches. (`108.00` in gradesData is legitimate kardex periodTotals cumulative hours for 202530, not the old CAPP total.)
- Parent SSR smoke render: Calificaciones default term courses 9 + all 15 term options + GPA values; CAPP 111 badges, progress `111/68/61.26%/43/38.74%/0/0.00%`, total `178.00`, no capture-only groups, no identity leak.

### Follow-up 2 verification
- `npm run build`: `✓ 56 modules transformed`, `dist/assets/index-XN4KAAe9.css 260.86 kB`, `dist/assets/index-D0Mq44Gn.js 392.01 kB`, `✓ built in 1.12s`.
- Node data check: `DATA PASS: 1 term (202510) Primer Semestre 2025-2026, 9 rows exact, credits 15.00`.
- Identity grep clean; no old kardex terms/courses or accordion leftovers in `gradesData.js` / `Calificaciones.jsx`.
- Parent SSR smoke render: single Periodo option `Primer Semestre 2025-2026`, 9-row 6-column table with exact headers and rows, title/search/GPA unchanged, no other periods, no captured identity leak.
- `ProgresoCarrera.jsx` and `cappData.js` untouched.

## Next step
Commit follow-up 2 on `fix/calificaciones-periodo-2025-2026`, merge to `main`, push for Vercel.
