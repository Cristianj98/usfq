# Portal fidelity from captured HTML

## Objective
Rebuild the Microsoft sign-in, SharePoint Discover, DragonSpace, and Banner dashboard screens so they match the real captured HTML (`capturas/`). Keep the session flow and the existing kardex.

## Problem
The first portal build followed the prose in `Reglas.md`. The real captures show different content and layouts: Microsoft's real account/password pages, SharePoint Discover news and recent items, DragonSpace microsites and news, and Banner as a left-menu services page rather than a tile grid.

## Why
The user wants the replica to look like the real portal, not a summary of it.

## Captures (read-only reference, gitignored)
- `capturas/microsoft/cuenta.txt` — Selección de la cuenta
- `capturas/microsoft/contrasena.txt` — Iniciar sesión en la cuenta (password)
- `capturas/sharepoint/sharepoint.txt` — SharePoint Descubrir
- `capturas/dragonspace/dragonspace.txt` — DragonSpace Inicio; the Aplicaciones modal is inside this file
- `capturas/banner/servicios.txt` — Banner Student Self Service

`capturas/dragonspace/modal.txt` is byte-identical to `dragonspace.txt`.

## Scope
- Rebuild `/login` as the real Microsoft sign-in page (email step, then password step with the identity banner).
- Rebuild `/auth/microsoft` as the real Microsoft "Selección de la cuenta" page.
- Rebuild `/sharepoint` with the real Discover content: news carousel, recent sites, coworker updates, recent items table.
- Rebuild `/dragonspace` with the real topic home content and the Aplicaciones modal.
- Rebuild `/usfq/dashboard` as the real Banner services page with header menus, greeting, two service columns, cookie consent modal, and teacher evaluation modal.
- Keep flow: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` (Apps modal → Banner) → `/usfq/dashboard` → Kárdex → `/kardex`.

## Constraints
- Keep the student identity from `src/data/studentData.js`: María Jose Barona Marcial, 00336816, MJ, ODONTOLOGÍA, etc. The captures show Eimy Saraleth Manya Urquizo; replace that name/email with the demo identity wherever it appears.
- Do not change the working login credentials in `src/context/AuthContext.jsx` (`mjbarona@estud.usfq.edu.ec`).
- Do not touch the kardex views, grades, tabs, or its dark scale navbar.
- Do not edit `Reglas.md`, `reference.html`, or the captures.
- Session-bound images (profile photo, DragonSpace site logo, news thumbnails, student photo) are placeholders: CSS gradients, Font Awesome icons, initials. The public USFQ logo URL returned 404, so use a placeholder there too.
- Keep Vite + React 18 + Bootstrap 5 + React Router 6. No backend.
- Keep the existing session gate: missing `usfq_session` → `/login`; logout clears it.
- UI copy comes from the captures, in Spanish. Code comments in English.
- No test runner. Verify with `npm run build`.

## Checklist
- [x] T1 Rebuild `/login` and `/auth/microsoft` from the Microsoft captures. Route: delegated.
- [x] T2 Rebuild `/sharepoint` from the SharePoint capture. Route: delegated.
- [x] T3 Rebuild `/dragonspace` and the Aplicaciones modal from the DragonSpace capture. Route: delegated.
- [x] T4 Rebuild `/usfq/dashboard` from the Banner capture. Route: delegated.
- [x] T5 Verify `npm run build` and record the result. Route: delegated command.

## Acceptance
- Login looks like Microsoft's page (not the old Bootstrap card) and still authenticates with the demo credentials.
- Account selection still continues to `/sharepoint`.
- SharePoint shows "Estas son las novedades", "Sitios recientes", "Actualizaciones de sus compañeros de trabajo", and "Elementos recientes" with the captured items.
- DragonSpace shows the captured sections and the Apps modal; the Banner card opens `/usfq/dashboard`.
- Banner shows "Servicios para Estudiantes", the greeting, the two service columns, and the modals; "Kárdex Académico" opens `/kardex`.
- `npm run build` succeeds.

## Progress
Implemented on `feature/portal-fidelity` in two work-unit commits plus this docs commit. Nothing pushed.

- `12d53998c70d5097b6da482d23f32e9b1cd2a2ab` — `feat: rebuild the Microsoft sign-in and account picker` (408 insertions, 140 deletions)
- `4f92a689d1f504a06b5c9657781ef8f36140335c` — `feat: rebuild SharePoint, DragonSpace and Banner from the captures` (2823 insertions, 1414 deletions)
- this docs commit — `.gitignore` for `capturas/` and this record

Placeholders replace session-bound images (profile photo, site logo, thumbnails, student photo): gradients, Font Awesome icons, initials. The public USFQ logo URL returned 404, so no external image is used.

## Verification
- Writer `npm run build`: success, vite v6.4.6, 52 modules, built in 1.11s.
- Parent `npm run build` on the final tree: success, vite v6.4.6, 52 modules, built in 1.24s.
- Parent `npm run build` on `12d5399` in a clean worktree: success, 52 modules, built in 1.27s.
- No browser pass. No test runner in the repo.

## Next step
Human browser check and, if wanted, push/PRs. The previous portal-flow chain is still unpushed because GitHub auth was missing.
