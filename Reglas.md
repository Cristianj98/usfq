# CORRECCIÓN: Mostrar las materias de las capturas con el DISEÑO ORIGINAL del kárdex

NO usar modo oscuro, NO usar checks verdes, NO usar la palabra "Pendiente" ni el formato móvil de lista.

Todas las materias deben renderizarse usando EXACTAMENTE el estilo y estructura del archivo `reference.html`:
- Tablas Bootstrap claras: `table table-striped`, `table-responsive`.
- Encabezados de sección: `bg-secondary text-white p-2`.
- Columnas del Tab 1 ("Kardex por Materia"):
  Materia | Curso | Nombre del Curso | Modalidad | Nivel | Créditos | Nota | NRC | Período | I/E | Origen
- Columnas del Tab 2 ("Kardex Seguimiento Académico") por cada período:
  Materia | Curso | Nombre Curso | NRC | Modalidad | Nivel | Intentados | Aprobados | Nota | I/E
  con footer: Intentadas / Aprobadas / GPA Grado.

## Regla para materias pendientes / en curso
Si una materia está pendiente (en las capturas aparecía como "Pendiente" o "—"):
- NO mostrar "Pendiente".
- En la columna **Nota** mostrar: `<span class="text-danger">*</span>`
- En la columna **Origen** (Tab 1) mostrar: `En Progreso`
- Mantener la nota en rojo `text-danger` tal como en `reference.html`.
- Al pie de la tabla mantener la nota roja original:
  "Nota: Las calificaciones marcadas en rojo con un asterisco indican que aún no han sido pasadas al historial académico oficial."

## Datos a mostrar
Usar `src/data/kardexData.js` (abajo). Los semestres y materias deben aparecer agrupados igual que en las capturas:
1. Primer Semestre
2. Segundo Semestre
3. Verano del Primer Año
4. Tercer Semestre
5. Cuarto Semestre
6. Quinto Semestre
7. Sexto Semestre
8. Verano del Tercer Año

Mantener también la info del alumno, resumen kárdex, totales por modalidad y totales por período con el mismo estilo original.