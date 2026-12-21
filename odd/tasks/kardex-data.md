# Kardex data update from the declared planning record

## Objective
Replace the kardex dataset with the student-provided declared planning record while keeping the existing two-tab UI.

## Source
The user pasted the full "Kárdex académico" page: 111 malla subjects across 15 semesters and summers, 68 approved, 43 pending, 178 total credits, 106 approved credits, and a declared GPA of 3.23.

## Mapping
- Each malla section becomes a period: `202310` through `202730`.
- `courses` is the flat, alphabetically sorted list of the 111 malla courses.
- Pending courses use `nota: "*"` and `pending: true`.
- The malla has no NRCs. Four NRCs from the separate current-semester table are filled where code and normalized name match: ODT 3301, ODT 3102, ODT 4006, ODT 3502.
- Modality is not in the source. ADM 3002 and ECN 1001 keep the known `EL` modality; the rest are `PR`.
- Per-period GPA is not in the source, so `gpa`, `gpaSem`, and `gpaAcum` use `—`. The summary keeps the declared 3.23.
- The separate "Séptimo semestre cursado" 9-course table is not represented because the two-tab design has no card for it. Its four matching NRCs enrich the malla rows.

## Verification
- `npm run build`: success, vite v6.4.6, 52 modules.
- Node import checks: 111 courses, 68 approved, 43 pending, 178.00 total credits, 106.00 approved credits, 15 periods, final accumulated 178.00/106.00.
- Period course counts match the source: 9, 9, 4, 10, 8, 4, 9, 11, 5, 11, 10, 1, 8, 10, 2.
- `SemesterTracking` row keys now include `materia` to avoid duplicate React keys when NRCs are empty.

## Commit
- `fde2b66fd23c9d69d6abd65eb47e7540f7011a2d` — `feat(kardex): replace academic data with the declared planning record`
