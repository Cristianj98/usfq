# Portal flow: SharePoint, DragonSpace, Banner

## Objective
Add the demo navigation flow from login through Microsoft account selection, SharePoint discover, DragonSpace, and Banner Student Self Service, ending at the existing kardex. Student identity comes from `src/data/studentData.js`.

## Problem
`Reglas.md` now requires screens and routes that did not exist. The app only had `/login` and `/kardex`, and login jumped straight to the kardex.

## Why
The updated rules define the walkthrough the demo has to show: institutional login, Microsoft account pick, SharePoint, DragonSpace apps, Banner dashboard, then kardex.

## Scope
- Keep the existing login form, credentials, and kardex tables.
- Add `/auth/microsoft`, `/sharepoint`, `/dragonspace`, and `/usfq/dashboard`.
- Use `studentData.js`, `dragonSpaceApps.js`, and `MicrosoftLogo.jsx`.
- Session gate stays `localStorage` key `usfq_session`.

## Constraints
- Do not edit `reference.html`.
- Do not change kardex grades, columns, tabs, or the dark scale navbar structure.
- Do not render `curriculumScreensData.js` or `midtermImageData`.
- Do not change the working login email or password.
- Latest flow in `Reglas.md` wins over earlier duplicated sections.
- UI copy stays in the Spanish already used by the app and the spec.
- No test runner exists. Verification is `npm run build`.

## Resolved decisions
- Authenticated visits to `/` and `/login` go to `/sharepoint`, not `/kardex`.
- After a successful login, go to `/auth/microsoft`, then the account card goes to `/sharepoint`.
- SharePoint "Portal USFQ" / "DragonSpace" and "Ir al Portal Estudiantil" go to `/dragonspace`.
- SharePoint "Ver Kárdex" and the DragonSpace kardex card go to `/kardex`.
- DragonSpace Apps waffle and the Apps rail item open the applications modal.
- Banner card in that modal goes to `/usfq/dashboard`.
- Dashboard tile "Trabajo del curso / Kárdex Académico" goes to `/kardex`.
- Display name is exactly `María Jose Barona Marcial` from `studentData.js`.
- Login credentials stay `mjbarona@estud.usfq.edu.ec` and the existing password.

## Checklist
- [x] T1 Point login at Microsoft account selection and protect the new routes. Route: delegated. Trigger: 2+ non-trivial files.
- [x] T2 Build `/sharepoint` from the latest rules. Route: delegated.
- [x] T3 Build `/dragonspace` with the rail and applications modal. Route: delegated.
- [x] T4 Build `/usfq/dashboard` with Banner header, tiles, and modals. Route: delegated.
- [x] T5 Align displayed student name to `studentData` without touching grades. Route: delegated.
- [x] T6 Run `npm run build` and record the result. Route: delegated command. Parent re-ran the same command.

## Acceptance
- Flow works: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` (Banner card) → `/usfq/dashboard` → `/kardex`.
- Missing `usfq_session` redirects to `/login`. Logout clears it.
- Kardex still has only the two original tabs and the dark scale navbar.
- `vercel.json` still rewrites to `/index.html`.
- `npm run build` succeeds.

## Delivery
`ask-on-risk`, chain strategy `feature-branch-chain`. Tracker `feature/portal-flow` stays at `main` (`d1400da`) so child PRs have a clean base. Nothing was pushed.

| Slice | Branch | Commit | Changed lines | Budget |
| --- | --- | --- | --- | --- |
| 1 Identity | `feature/portal-flow-01-identity` | `bb1201a2c93a241982f266f25e68430e6b8051ce` | 33 | inside |
| 2 Microsoft | `feature/portal-flow-02-microsoft` | `76fc6cb5a62bd88a4cbabe4dfc3b8159576fc32c` | 198 | inside |
| 3 SharePoint | `feature/portal-flow-03-sharepoint` | `8742b482f6af65a3c2cdc705f112e69071fa1608` | 1053 | `size:exception` |
| 4 DragonSpace | `feature/portal-flow-04-dragonspace` | `cc22a3a6b972cbedb32058003776ad0fe10c8c3f` | 389 | inside |
| 5 Dashboard | `feature/portal-flow-05-dashboard` | `843f65214ce0556f4378abb8bf12d9f377ed7708` | 764 | `size:exception` |
| 6 Rules and this document | `feature/portal-flow-06-docs` | this commit | spec plus this file | `size:exception` |

`size:exception` reasons, after one slicing pass:
- SharePoint: the shared shell stylesheet is 621 lines and belongs with the screen that introduces it. Splitting the stylesheet by selector would not leave a working screen.
- Dashboard: the page and its stylesheet are one visual unit (764 lines).
- Rules: `Reglas.md` is one user-authored spec (488 lines) and should not be split mid-document.

## Progress
T1–T6 are implemented on the child chain. Receipt-driven development is off, so no native review was started. Assessed risk before the split was medium (`executable_change` on `src/App.jsx`).

## Verification
- Writer `npm run build`: success, vite v6.4.6, 52 modules, built in 1.02s.
- Parent spot check before the split: success, vite v6.4.6, 52 modules, built in 1.07s.
- Parent spot check on `feature/portal-flow-05-dashboard`: success, vite v6.4.6, 52 modules, built in 1.24s.
- No browser pass. No test runner in the repo.
- Source files on the dashboard tip match the implemented screens. Responsive CSS rules were kept and grouped with the slice that introduces them.

## Next step
Open the feature-branch-chain PRs only after the user authorizes the push. Do not push from this document.
