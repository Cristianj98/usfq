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

# CORRECCIÓN FINAL: Navbar original + eliminar sección "Avance Curricular por Semestre"

1. **NAVBAR (replicar exactamente la captura):**
   - Usar la estructura original: `<nav class="navbar navbar-expand-lg navbar-dark bg-negro-escamas fixed-top">`.
   - Fondo `bg-negro-escamas`: negro/gris oscuro con textura sutil de escamas/rombos negros (si no hay imagen, usar `background-color: #1b1b1b` con patrón CSS oscuro; NO fondo blanco ni borde rojo).
   - Izquierda: `<a class="navbar-brand text-white">Kárdex Académico</a>`.
   - Derecha: 
     - Texto blanco: `Bienvenido, <b>Eimy Saraleth Manya Urquizo</b>` (oculto en xs con `d-none d-sm-inline-block`).
     - Avatar circular (`rounded-circle`, fondo gris translúcido, icono/dragón blanco o `fa-user`).
     - Botón oscuro: `<button class="btn btn-sm btn-dark mx-1"><i class="fas fa-right-from-bracket"></i> Salir</button>`.
   - Eliminar cualquier estilo de navbar blanco/rojo anterior.

2. **ELIMINAR por completo la sección/tab/componente "Avance Curricular por Semestre":**
   - No renderizar `curriculumScreensData.js` ni `midtermImageData` ni ninguna vista extra de semestres en formato resumen.
   - Dejar únicamente los 2 tabs originales de `reference.html`:
     1. `Kardex por Materia`
     2. `Kardex Seguimiento Académico`
   - Las notas y tablas deben verse exactamente como el kárdex original (tablas claras Bootstrap, encabezados `bg-secondary text-white`, pendientes con `<span class="text-danger">*</span>` y `En Progreso`).
   - Mantener solo los datos reales del kárdex (con los ajustes ya indicados: Cultura Gastronómica con A y Emergencias de endodoncia con B si aparecen en la tabla), sin crear secciones nuevas ni inventar filas.

3. **NO modificar** login, rutas ni el resto de la estructura ya funcional. Verificar que `npm run build` compile sin errores.

## LOGO DE MICROSOFT (OBLIGATORIO — IGUAL AL ORIGINAL)
En `/auth/microsoft` (y donde aparezca el encabezado de Microsoft):
- Usar el componente `MicrosoftLogo.jsx` con el SVG oficial de 4 cuadrados:
  - Rojo `#F25022` (arriba izquierda)
  - Verde `#7FBA00` (arriba derecha)
  - Azul `#00A4EF` (abajo izquierda)
  - Amarillo `#FFB900` (abajo derecha)
  - Separación de 1px entre cuadrados (viewBox 21x21 con rects de 10x10 en 0,0 / 11,0 / 0,11 / 11,11).
- Texto "Microsoft" al lado derecho en gris `#5E5E5E`, fuente Segoe UI, peso 600, tamaño ~1.35rem.
- NO usar icono genérico, NO cambiar colores, NO usar FontAwesome para este logo.
- En la tarjeta de "Selección de la cuenta", el logo debe ir alineado a la izquierda arriba del título "Selección de la cuenta", tal como en la captura.

# PANTALLA `/sharepoint`: Navegación estilo SharePoint/OneDrive USFQ + Datos del Alumno

## 1. DATOS DEL ALUMNO (fuente única: `src/data/studentData.js`)
Mostrar en esta pantalla y mantener consistencia en login, navbar y kardex:
- Nombre: María Jose Barona Marcial
- Código: 00336816
- Colegio: Ciencias de la Salud
- Carrera: ODONTOLOGÍA
- Campus: Cumbayá - Cumbayá - USFQ
- Estatus: Activo
- Atributos: C16 - Habilitar 16 créditos (202310)
- Aviso: `* Este no es un Transcript Oficial *`
- Iniciales avatar: MJ

## 2. DISEÑO GENERAL (tema USFQ extraído de Sharepoint.txt)
- Fondo blanco `#FFFFFF`; superficies `#F3F2F1` y `#EDEBE9`.
- Color principal USFQ: `#E11B22` (hover `#ED7074`, oscuro `#CA181E`).
- Texto principal `#323130`; secundario `#605E5C`.
- Tipografía `"Segoe UI", system-ui, -apple-system, sans-serif`.
- Barra superior de 48–50px, altura completa, sticky/fixed.
- Layout con rail lateral izquierdo de iconos y área principal desplazable.

## 3. BARRA SUPERIOR (SuiteBar roja)
- Izquierda: icono waffle (app launcher) + logo/título "OneDrive" o "SharePoint".
- Centro: buscador pill blanco con placeholder "Buscar" e icono de lupa.
- Derecha: icono de compartir/estado, texto truncado `María Jose Barona Marcial`, avatar circular rojo/gris con iniciales `MJ`.
- Al hacer clic en el perfil debe poder cerrar sesión o volver a `/login`.

## 4. BANNER DE AVISO
Debajo de la barra roja:
- Texto: "Mantenga OneDrive completamente optimizado. Seleccionar Permitir para conectarse a dispositivos locales para que todo siga funcionando con rapidez. Más información"
- Botón "Permitir" y botón cerrar "X". (Funcional: al cerrar se oculta).

## 5. RAIL LATERAL IZQUIERDO
Iconos verticales:
- Inicio (activo)
- Mi contenido (carpeta)
- Personas
- Favoritos (estrella)
- Librerías / Sitios
- Papelera
- Abajo: accesos rápidos / avatares.
- IMPORTANTE: agregar un acceso destacado a "Portal USFQ" / "DragonSpace" que navegue a `/usfq/dashboard`.

## 6. CONTENIDO PRINCIPAL
### A. Bloque "Información del Alumno y Carrera" (integrado como tarjeta/panel de navegación)
Debe mostrarse en la parte superior del contenido o como tarjeta fijada en "Para ti", con estilo limpio de tarjeta SharePoint (borde `#EDEBE9`, fondo blanco, padding cómodo):
- Título: "Información del Alumno y Carrera"
- A la derecha, en texto destacado: `* Este no es un Transcript Oficial *`
- Datos en dos columnas:
  - Nombre del Alumno: María Jose Barona Marcial [00336816]
  - Colegio: Ciencias de la Salud
  - Carrera: ODONTOLOGÍA
  - Campus: Cumbayá - Cumbayá - USFQ
  - Estatus: Activo
  - Atributos: C16 - Habilitar 16 créditos (202310)
- Incluir botón primario rojo USFQ: "Ir al Portal Estudiantil" → navega a `/usfq/dashboard`.
- Incluir botón secundario: "Ver Kárdex" → navega directo a `/kardex`.

### B. Sección "Para ti"
- Título "Para ti" + botón azul/destacado "+ Crear o cargar" (visual, sin backend).
- Tarjetas de ejemplo como en la captura:
  1. "Presentation 1" — editado recientemente, 4 dic + botón "Abrir".
  2. "Oclusión Y Diagnóstico En Rehabilitación Or..." — MARIA JOSE NARANJO CABEZAS compartió esto..., 1 dic + botón "Abrir".

### C. Sección "Reciente"
- Filtros por iconos (Word, Excel, PowerPoint, PDF) y buscador "Filtrar por nombre o persona" funcional en cliente.
- Tabla: Nombre | Abierto | Propietario | Actividad.
- Filas de ejemplo:
  - PRACTICA PRECLINICO DE ENDOD... | Archivos de Helen Samantha Collaguazo F... | El mar a las 22:21 | Helen Samantha Collaguazo...
  - Presentation 1 | Archivos de Aileen Fernanda Acosta Napa | 4 dic | Aileen Fernanda Acosta Napa | Lesly Noemí...
  - Oclusión Y Diagnóstico En Rehabilit... | Archivos de MARIA JOSE NARANJO CABE... | 2 dic | MARIA JOSE NARANJO... | MARIA JOSE...
  - OKENSON | Archivos de MARIA JOSE NARANJO CABE... | 5 nov | MARIA JOSE NARANJO...
  - Copia de Horario1 | Mis archivos | 13 jul | María Jose Barona Marcial

## 7. NAVEGACIÓN DEL FLUJO
- Al hacer clic en "Ir al Portal Estudiantil" (o en el acceso "Portal USFQ" del rail) → `/usfq/dashboard`.
- Si el estudiante hace clic en "Ver Kárdex" → `/kardex`.
- El botón "Salir" del perfil limpia `localStorage` y vuelve a `/login`.

## 8. RESTRICCIONES
- NO usar el nombre anterior (Eimy Saraleth Manya Urquizo) en esta pantalla ni en ninguna parte si `studentData` ya fue actualizado.
- NO crear la sección "Avance Curricular por Semestre".
- Mantener el diseño fiel a SharePoint/OneDrive y el flujo general.
- Verificar `npm run build` sin errores.


# ACTUALIZACIÓN DE FLUJO: Agregar DragonSpace entre SharePoint Discover y el Dashboard USFQ

## 1. NUEVO ORDEN OBLIGATORIO DE NAVEGACIÓN
1. `/login` → Login demo con correo institucional.
2. `/auth/microsoft` → "Selección de la cuenta" (logo Microsoft oficial de 4 cuadrados + texto).
3. `/sharepoint` → SharePoint / OneDrive "Descubrir" (`_layouts/15/sharepoint.aspx/discover`).
4. `/dragonspace` → Sitio SharePoint **DragonSpace - Inicio** (`https://estudusfqedu.sharepoint.com/sites/DragonSpace`).
5. `/usfq/dashboard` → StudentSelfService (`studentCommonDashboard`) — a la espera del siguiente HTML.
6. `/kardex` → Kárdex académico con los 2 tabs originales.

- Desde `/sharepoint`, el acceso "Portal USFQ" / "DragonSpace" debe navegar primero a `/dragonspace` (NO directo a `/usfq/dashboard` ni a `/kardex`).
- Desde `/dragonspace`, los botones/tarjetas de acceso deben llevar a `/usfq/dashboard` (y opcionalmente un acceso directo "Ver Kárdex" a `/kardex` si se requiere).
- Mantener protección con `localStorage` (`usfq_session`). Si no hay sesión → `/login`.

## 2. DATOS DEL ALUMNO (fuente única: `src/data/studentData.js`)
Usar exactamente estos datos en `/sharepoint`, `/dragonspace` y `/kardex`:
- Nombre: María Jose Barona Marcial
- Código / Banner ID: 00336816
- Colegio: Ciencias de la Salud
- Carrera: ODONTOLOGÍA
- Campus: Cumbayá - Cumbayá - USFQ
- Estatus: Activo
- Atributos: C16 - Habilitar 16 créditos (202310)
- Aviso: `* Este no es un Transcript Oficial *`
- Iniciales avatar: MJ
- Correo institucional demo: `mbarona@estud.usfq.edu.ec` (o dominio `@estud.usfq.edu.ec`)

## 3. PANTALLA `/dragonspace` (DragonSpace - Inicio)
Replicar el shell de SharePoint con el tema USFQ extraído de `DragonSpace.txt`:
- **Colores oficiales USFQ:**
  - SuiteBar superior: `#E11B22` (hover `#ED7074`, oscuro `#CA181E`), texto blanco.
  - Fondo: `#FFFFFF`; superficies `#F3F2F1` / `#EDEBE9`.
  - Texto: `#323130`; secundario `#605E5C`.
  - Tipografía: `"Segoe UI", system-ui, -apple-system, sans-serif`.
- **Barra superior (48–50px, sticky/fixed):**
  - Izquierda: icono waffle (app launcher) + título del sitio `DragonSpace`.
  - Centro: buscador pill blanco "Buscar".
  - Derecha: icono de estado/compartir + texto truncado `María Jose Barona Marcial` + avatar circular con iniciales `MJ`.
  - Al hacer clic en el perfil debe permitir cerrar sesión o volver a `/login`.
- **Subcabecera / título del sitio:**
  - Título visible: `DragonSpace - Inicio`.
  - Breadcrumb o etiqueta: `estudusfqedu.sharepoint.com/sites/DragonSpace`.
- **Rail lateral izquierdo (iconos verticales tipo SharePoint):**
  - Inicio (activo)
  - Mi contenido
  - Personas
  - Favoritos
  - Sitios / Librerías
  - Papelera
  - Accesos rápidos abajo.
- **Contenido principal de DragonSpace:**
  - **Panel "Información del Alumno y Carrera"** (tarjeta estilo SharePoint, borde `#EDEBE9`, fondo blanco):
    - Título: "Información del Alumno y Carrera"
    - A la derecha: `* Este no es un Transcript Oficial *`
    - Dos columnas con:
      - Nombre del Alumno: María Jose Barona Marcial [00336816]
      - Colegio: Ciencias de la Salud
      - Carrera: ODONTOLOGÍA
      - Campus: Cumbayá - Cumbayá - USFQ
      - Estatus: Activo
      - Atributos: C16 - Habilitar 16 créditos (202310)
  - **Tarjetas / Quick Links de navegación** (en estilo webparts de SharePoint: news, editorial card, quick links):
    - Tarjeta principal: "Student Self Service USFQ" / "Portal Estudiantil" → botón que navega a `/usfq/dashboard`.
    - Tarjeta secundaria: "Kárdex Académico" → botón que navega a `/kardex`.
    - Tarjetas informativas de ejemplo (noticias/comunicados USFQ) sin inventar funcionalidad backend.
  - Mantener el aspecto limpio, tipo intranet universitaria, con el rojo USFQ `#E11B22` en botones primarios y acentos.

## 4. LOGO DE MICROSOFT (sin cambios)
En `/auth/microsoft` mantener el componente `MicrosoftLogo.jsx` con el SVG oficial de 4 cuadrados:
- Rojo `#F25022`, Verde `#7FBA00`, Azul `#00A4EF`, Amarillo `#FFB900`
- Texto `Microsoft` en `#5E5E5E`, Segoe UI, peso 600.

## 5. PANTALLA `/kardex` (MANTENER REGLAS YA APROBADAS)
- Navbar oscuro original `navbar-dark bg-negro-escamas fixed-top` con "Kárdex Académico", "Bienvenido, María Jose Barona Marcial", avatar y botón "Salir".
- SOLO 2 tabs originales:
  1. `Kardex por Materia`
  2. `Kardex Seguimiento Académico`
- ELIMINADO: No renderizar "Avance Curricular por Semestre", `curriculumScreensData.js` ni `midtermImageData`.
- Estilo claro Bootstrap original (`table table-striped`, `bg-secondary text-white p-2`), sin modo oscuro en tablas ni checks verdes.
- Pendientes/en curso: `<span class="text-danger">*</span>` en Nota y `En Progreso` en Origen.
- Ajustes de datos ya definidos:
  - Cultura Gastronómica (GST 0010): nota `A`.
  - Emergencias de endodoncia 1 (ODT 4006): nota `B`.
- No inventar materias ni campos fuera de `kardexData.js`.

## 6. VERIFICACIÓN
- Flujo completo funcional: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` → `/usfq/dashboard` → `/kardex`.
- `vercel.json` con rewrite a `/index.html` para evitar 404.
- `npm run build` sin errores.

# PANTALLA `/sharepoint`: Navegación estilo SharePoint/OneDrive USFQ + Datos del Alumno

## 1. DATOS DEL ALUMNO (fuente única: `src/data/studentData.js`)
Mostrar en esta pantalla y mantener consistencia en login, navbar y kardex:
- Nombre: María Jose Barona Marcial
- Código: 00336816
- Colegio: Ciencias de la Salud
- Carrera: ODONTOLOGÍA
- Campus: Cumbayá - Cumbayá - USFQ
- Estatus: Activo
- Atributos: C16 - Habilitar 16 créditos (202310)
- Aviso: `* Este no es un Transcript Oficial *`
- Iniciales avatar: MJ

## 2. DISEÑO GENERAL (tema USFQ extraído de Sharepoint.txt)
- Fondo blanco `#FFFFFF`; superficies `#F3F2F1` y `#EDEBE9`.
- Color principal USFQ: `#E11B22` (hover `#ED7074`, oscuro `#CA181E`).
- Texto principal `#323130`; secundario `#605E5C`.
- Tipografía `"Segoe UI", system-ui, -apple-system, sans-serif`.
- Barra superior de 48–50px, altura completa, sticky/fixed.
- Layout con rail lateral izquierdo de iconos y área principal desplazable.

## 3. BARRA SUPERIOR (SuiteBar roja)
- Izquierda: icono waffle (app launcher) + logo/título "OneDrive" o "SharePoint".
- Centro: buscador pill blanco con placeholder "Buscar" e icono de lupa.
- Derecha: icono de compartir/estado, texto truncado `María Jose Barona Marcial`, avatar circular rojo/gris con iniciales `MJ`.
- Al hacer clic en el perfil debe poder cerrar sesión o volver a `/login`.

## 4. BANNER DE AVISO
Debajo de la barra roja:
- Texto: "Mantenga OneDrive completamente optimizado. Seleccionar Permitir para conectarse a dispositivos locales para que todo siga funcionando con rapidez. Más información"
- Botón "Permitir" y botón cerrar "X". (Funcional: al cerrar se oculta).

## 5. RAIL LATERAL IZQUIERDO
Iconos verticales:
- Inicio (activo)
- Mi contenido (carpeta)
- Personas
- Favoritos (estrella)
- Librerías / Sitios
- Papelera
- Abajo: accesos rápidos / avatares.
- IMPORTANTE: agregar un acceso destacado a "Portal USFQ" / "DragonSpace" que navegue a `/usfq/dashboard`.

## 6. CONTENIDO PRINCIPAL
### A. Bloque "Información del Alumno y Carrera" (integrado como tarjeta/panel de navegación)
Debe mostrarse en la parte superior del contenido o como tarjeta fijada en "Para ti", con estilo limpio de tarjeta SharePoint (borde `#EDEBE9`, fondo blanco, padding cómodo):
- Título: "Información del Alumno y Carrera"
- A la derecha, en texto destacado: `* Este no es un Transcript Oficial *`
- Datos en dos columnas:
  - Nombre del Alumno: María Jose Barona Marcial [00336816]
  - Colegio: Ciencias de la Salud
  - Carrera: ODONTOLOGÍA
  - Campus: Cumbayá - Cumbayá - USFQ
  - Estatus: Activo
  - Atributos: C16 - Habilitar 16 créditos (202310)
- Incluir botón primario rojo USFQ: "Ir al Portal Estudiantil" → navega a `/usfq/dashboard`.
- Incluir botón secundario: "Ver Kárdex" → navega directo a `/kardex`.

### B. Sección "Para ti"
- Título "Para ti" + botón azul/destacado "+ Crear o cargar" (visual, sin backend).
- Tarjetas de ejemplo como en la captura:
  1. "Presentation 1" — editado recientemente, 4 dic + botón "Abrir".
  2. "Oclusión Y Diagnóstico En Rehabilitación Or..." — MARIA JOSE NARANJO CABEZAS compartió esto..., 1 dic + botón "Abrir".

### C. Sección "Reciente"
- Filtros por iconos (Word, Excel, PowerPoint, PDF) y buscador "Filtrar por nombre o persona" funcional en cliente.
- Tabla: Nombre | Abierto | Propietario | Actividad.
- Filas de ejemplo:
  - PRACTICA PRECLINICO DE ENDOD... | Archivos de Helen Samantha Collaguazo F... | El mar a las 22:21 | Helen Samantha Collaguazo...
  - Presentation 1 | Archivos de Aileen Fernanda Acosta Napa | 4 dic | Aileen Fernanda Acosta Napa | Lesly Noemí...
  - Oclusión Y Diagnóstico En Rehabilit... | Archivos de MARIA JOSE NARANJO CABE... | 2 dic | MARIA JOSE NARANJO... | MARIA JOSE...
  - OKENSON | Archivos de MARIA JOSE NARANJO CABE... | 5 nov | MARIA JOSE NARANJO...
  - Copia de Horario1 | Mis archivos | 13 jul | María Jose Barona Marcial

## 7. NAVEGACIÓN DEL FLUJO
- Al hacer clic en "Ir al Portal Estudiantil" (o en el acceso "Portal USFQ" del rail) → `/usfq/dashboard`.
- Si el estudiante hace clic en "Ver Kárdex" → `/kardex`.
- El botón "Salir" del perfil limpia `localStorage` y vuelve a `/login`.

## 8. RESTRICCIONES
- NO usar el nombre anterior (Eimy Saraleth Manya Urquizo) en esta pantalla ni en ninguna parte si `studentData` ya fue actualizado.
- NO crear la sección "Avance Curricular por Semestre".
- Mantener el diseño fiel a SharePoint/OneDrive y el flujo general.
- Verificar `npm run build` sin errores.

# ACTUALIZACIÓN DE FLUJO: Agregar DragonSpace entre SharePoint Discover y el Dashboard USFQ

## 1. NUEVO ORDEN OBLIGATORIO DE NAVEGACIÓN
1. `/login` → Login demo con correo institucional.
2. `/auth/microsoft` → "Selección de la cuenta" (logo Microsoft oficial de 4 cuadrados + texto).
3. `/sharepoint` → SharePoint / OneDrive "Descubrir" (`_layouts/15/sharepoint.aspx/discover`).
4. `/dragonspace` → Sitio SharePoint **DragonSpace - Inicio** (`https://estudusfqedu.sharepoint.com/sites/DragonSpace`).
5. `/usfq/dashboard` → StudentSelfService (`studentCommonDashboard`) — a la espera del siguiente HTML.
6. `/kardex` → Kárdex académico con los 2 tabs originales.

- Desde `/sharepoint`, el acceso "Portal USFQ" / "DragonSpace" debe navegar primero a `/dragonspace` (NO directo a `/usfq/dashboard` ni a `/kardex`).
- Desde `/dragonspace`, los botones/tarjetas de acceso deben llevar a `/usfq/dashboard` (y opcionalmente un acceso directo "Ver Kárdex" a `/kardex` si se requiere).
- Mantener protección con `localStorage` (`usfq_session`). Si no hay sesión → `/login`.

## 2. DATOS DEL ALUMNO (fuente única: `src/data/studentData.js`)
Usar exactamente estos datos en `/sharepoint`, `/dragonspace` y `/kardex`:
- Nombre: María Jose Barona Marcial
- Código / Banner ID: 00336816
- Colegio: Ciencias de la Salud
- Carrera: ODONTOLOGÍA
- Campus: Cumbayá - Cumbayá - USFQ
- Estatus: Activo
- Atributos: C16 - Habilitar 16 créditos (202310)
- Aviso: `* Este no es un Transcript Oficial *`
- Iniciales avatar: MJ
- Correo institucional demo: `mbarona@estud.usfq.edu.ec` (o dominio `@estud.usfq.edu.ec`)

## 3. PANTALLA `/dragonspace` (DragonSpace - Inicio)
Replicar el shell de SharePoint con el tema USFQ extraído de `DragonSpace.txt`:
- **Colores oficiales USFQ:**
  - SuiteBar superior: `#E11B22` (hover `#ED7074`, oscuro `#CA181E`), texto blanco.
  - Fondo: `#FFFFFF`; superficies `#F3F2F1` / `#EDEBE9`.
  - Texto: `#323130`; secundario `#605E5C`.
  - Tipografía: `"Segoe UI", system-ui, -apple-system, sans-serif`.
- **Barra superior (48–50px, sticky/fixed):**
  - Izquierda: icono waffle (app launcher) + título del sitio `DragonSpace`.
  - Centro: buscador pill blanco "Buscar".
  - Derecha: icono de estado/compartir + texto truncado `María Jose Barona Marcial` + avatar circular con iniciales `MJ`.
  - Al hacer clic en el perfil debe permitir cerrar sesión o volver a `/login`.
- **Subcabecera / título del sitio:**
  - Título visible: `DragonSpace - Inicio`.
  - Breadcrumb o etiqueta: `estudusfqedu.sharepoint.com/sites/DragonSpace`.
- **Rail lateral izquierdo (iconos verticales tipo SharePoint):**
  - Inicio (activo)
  - Mi contenido
  - Personas
  - Favoritos
  - Sitios / Librerías
  - Papelera
  - Accesos rápidos abajo.
- **Contenido principal de DragonSpace:**
  - **Panel "Información del Alumno y Carrera"** (tarjeta estilo SharePoint, borde `#EDEBE9`, fondo blanco):
    - Título: "Información del Alumno y Carrera"
    - A la derecha: `* Este no es un Transcript Oficial *`
    - Dos columnas con:
      - Nombre del Alumno: María Jose Barona Marcial [00336816]
      - Colegio: Ciencias de la Salud
      - Carrera: ODONTOLOGÍA
      - Campus: Cumbayá - Cumbayá - USFQ
      - Estatus: Activo
      - Atributos: C16 - Habilitar 16 créditos (202310)
  - **Tarjetas / Quick Links de navegación** (en estilo webparts de SharePoint: news, editorial card, quick links):
    - Tarjeta principal: "Student Self Service USFQ" / "Portal Estudiantil" → botón que navega a `/usfq/dashboard`.
    - Tarjeta secundaria: "Kárdex Académico" → botón que navega a `/kardex`.
    - Tarjetas informativas de ejemplo (noticias/comunicados USFQ) sin inventar funcionalidad backend.
  - Mantener el aspecto limpio, tipo intranet universitaria, con el rojo USFQ `#E11B22` en botones primarios y acentos.

## 4. LOGO DE MICROSOFT (sin cambios)
En `/auth/microsoft` mantener el componente `MicrosoftLogo.jsx` con el SVG oficial de 4 cuadrados:
- Rojo `#F25022`, Verde `#7FBA00`, Azul `#00A4EF`, Amarillo `#FFB900`
- Texto `Microsoft` en `#5E5E5E`, Segoe UI, peso 600.

## 5. PANTALLA `/kardex` (MANTENER REGLAS YA APROBADAS)
- Navbar oscuro original `navbar-dark bg-negro-escamas fixed-top` con "Kárdex Académico", "Bienvenido, María Jose Barona Marcial", avatar y botón "Salir".
- SOLO 2 tabs originales:
  1. `Kardex por Materia`
  2. `Kardex Seguimiento Académico`
- ELIMINADO: No renderizar "Avance Curricular por Semestre", `curriculumScreensData.js` ni `midtermImageData`.
- Estilo claro Bootstrap original (`table table-striped`, `bg-secondary text-white p-2`), sin modo oscuro en tablas ni checks verdes.
- Pendientes/en curso: `<span class="text-danger">*</span>` en Nota y `En Progreso` en Origen.
- Ajustes de datos ya definidos:
  - Cultura Gastronómica (GST 0010): nota `A`.
  - Emergencias de endodoncia 1 (ODT 4006): nota `B`.
- No inventar materias ni campos fuera de `kardexData.js`.

## 6. VERIFICACIÓN
- Flujo completo funcional: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` → `/usfq/dashboard` → `/kardex`.
- `vercel.json` con rewrite a `/index.html` para evitar 404.
- `npm run build` sin errores.

# PANTALLA `/dragonspace`: Agregar rail lateral real y modal "Aplicaciones"

## 1. RAIL LATERAL IZQUIERDO DE DRAGONSPACE (replicar captura)
Usar `dragonSpaceRail` de `src/data/dragonSpaceApps.js`:
Apps | Correo | D2L | Home | Workplace | Servicios | Dragon Help | Portal Documental USFQ | Calendario
- Fondo blanco/gris claro, icono rojo/oscuro según captura.
- El ítem activo ("Apps" cuando el modal está abierto o por defecto en esa vista) debe marcarse en rojo USFQ `#E11B22`.
- Al hacer clic en "Apps" o en el icono waffle de la barra roja superior, abrir el modal "Aplicaciones".

## 2. MODAL / DRAWER "Aplicaciones" (overlay sobre DragonSpace)
Replicar exactamente la captura:
- Overlay oscuro semitransparente sobre el contenido de DragonSpace.
- Panel/drawer blanco grande (casi full-width dentro del área principal, con scroll interno), borde redondeado, sombra suave.
- **Cabecera del modal:**
  - Izquierda: título "Aplicaciones" en negro/negrita (`~1.4rem`).
  - Derecha: icono de abrir en ventana/pop-out (`fa-up-right-from-square` o similar) + botón "X" para cerrar (`fa-xmark`).
- **Grid de tarjetas (3 columnas en desktop, responsive a 1-2 en móvil):**
  - Cada tarjeta: fondo blanco, borde gris muy suave `#e5e7eb`, esquinas redondeadas, padding cómodo, sombra ligera.
  - Fila superior: logo/icono a la izquierda + nombre de la app en azul (`#0f6cbd` / `#2563eb`) negrita + icono de pin (📌) a la derecha.
  - Debajo: descripción en gris oscuro (`#323130`), tamaño ~0.85rem.
- **Aplicaciones y textos exactos (usar `appsModalData`):**
  1. Clarivate Web of Science — "Base de Datos de citas y resúmenes de literatura revisada por pares: revistas científicas, libros y actas de congresos."
  2. MyLOFT — "Plataforma digital que actúa como una biblioteca personal, accede, organiza, comparte y lee contenido digital suscrito por la Biblioteca USFQ."
  3. Scopus — "Base de Datos de citas y resúmenes de literatura revisada por pares: revistas científicas, libros y actas de congresos."
  4. Freepik — "Banco de imágenes con productora propia que ofrece más de 10 millones de recursos gráficos."
  5. Whiteboard — "Pizarra digital en la nube que permite la colaboración visual y creativa para equipos y personas en entornos de aprendizaje o de trabajo."
  6. Biblioteca (ExLibris Primo) — "Búsqueda de libros impresos y electrónicos, videos, artículos, archivos digitales y más."
  7. D2L — "D2L es la plataforma educativa que permite el acceso a contenido académico en línea."
  8. Banner — "Tablero de procesos académicos."

## 3. NAVEGACIÓN DEL MODAL
- Clic en tarjeta **Banner** → cerrar modal y navegar a `/usfq/dashboard` (StudentSelfService / tablero académico).
- Clic en "X" o fuera del panel → cerrar modal y permanecer en `/dragonspace`.
- Las demás apps pueden ser botones visuales sin backend (no romper la navegación).

## 4. DATOS Y ESTILO GENERAL (sin cambios)
- Mantener datos del alumno: María Jose Barona Marcial [00336816], Ciencias de la Salud, ODONTOLOGÍA, Cumbayá - Cumbayá - USFQ, Activo, C16 - Habilitar 16 créditos (202310).
- Tema USFQ: barra roja `#E11B22`, texto `#323130`, tipografía Segoe UI.
- El logo de Microsoft en `/auth/microsoft` sigue igual (4 cuadrados oficiales).
- El flujo completo queda: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` (con modal Apps) → clic Banner → `/usfq/dashboard` → `/kardex`.
- Verificar `npm run build` sin errores.

# PANTALLA `/usfq/dashboard`: Banner / StudentSelfService ("Tablero de servicios para alumnos")

## 1. FLUJO COMPLETO ACTUALIZADO
1. `/login` → Login demo institucional.
2. `/auth/microsoft` → "Selección de la cuenta" (logo Microsoft oficial 4 cuadrados).
3. `/sharepoint` → SharePoint / OneDrive "Descubrir".
4. `/dragonspace` → DragonSpace - Inicio + modal "Aplicaciones".
5. Clic en tarjeta **Banner** dentro del modal → navegar a `/usfq/dashboard`.
6. `/usfq/dashboard` → **Banner Student Self Service - Tablero de servicios para alumnos**.
7. Clic en tarjeta/tile de **Kárdex / Trabajo del curso** → navegar a `/kardex`.

Mantener `usfq_session` en `localStorage`. Sin sesión → `/login`. Botón "Salir" limpia sesión y vuelve a `/login`.

## 2. DATOS DEL ALUMNO (fuente única: `src/data/studentData.js`)
Usar en toda la app, incluyendo `/usfq/dashboard`:
- Nombre: María Jose Barona Marcial
- Código / Banner ID: 00336816
- Colegio: Ciencias de la Salud
- Carrera: ODONTOLOGÍA
- Campus: Cumbayá - Cumbayá - USFQ
- Estatus: Activo
- Atributos: C16 - Habilitar 16 créditos (202310)
- Iniciales avatar: MJ

## 3. DISEÑO DE `/usfq/dashboard` (Aurora Theme / Ellucian Banner USFQ)
- Fondo general: gris claro `#f3f2f1` / blanco.
- Color primario USFQ: rojo `#E11B22`, hover `#ED7074`, oscuro `#CA181E`.
- Tipografía: `"Segoe UI", system-ui, -apple-system, sans-serif`.
- **Header superior (Aurora, ~50px, rojo USFQ `#E11B22`, texto blanco):**
  - Izquierda:
    - Botón/icono menú **Banner** (tres líneas / hamburguesa).
    - Branding / icono Inicio que navega a `/usfq/dashboard`.
  - Centro/izquierda contextual: título **"Autoservicio de Banner"** / breadcrumb **"Alumno"**.
  - Derecha:
    - Botón **Herramientas** (icono tuerca) con menú desplegable que contiene:
      - `Configuración de idioma`
      - `Acerca de`
      - `Atajos del teclado`
    - Botón **Perfil** (icono usuario) con nombre **María Jose Barona Marcial** y opción desplegable **`Salir`** (cierra sesión → `/login`).
    - Campana de **Notificaciones** mostrando `0`.
- **Título de la página (debajo del header):**
  - `Tablero de servicios para alumnos`
- **Contenido principal: Grid de tarjetas/tiles de servicios estudiantiles** (estilo Banner 9 Student Self Service, tarjetas blancas con borde `#e1dfdd`, sombra ligera, icono + título + breve descripción):
  1. **Trabajo del curso / Kárdex Académico** (destacada, borde o icono rojo USFQ) → al hacer clic navega a `/kardex`. Descripción: "Consulte calificaciones, notas parciales y avance académico (Kárdex)."
  2. **Histórico académico (Transcript)** (visual/demo, sin backend).
  3. **Perfil del alumno** (visual/demo: muestra Colegio, Carrera, Campus, Estatus).
  4. **Inscripción y horario** (visual/demo).
  5. **Cuenta estudiantil / Pagos** (visual/demo).
  6. **Ayuda financiera** (visual/demo).
  7. **Trámites y solicitudes** (visual/demo).
  - Cada tarjeta con icono representativo (Font Awesome) y botón/enlace "Abrir".
- **Footer:**
  - Texto pequeño centrado/izquierdo: `© 2013-2025 Ellucian Company L.P. y sus afiliados. Todos los derechos reservados.`

## 4. MODALES DE BANNER
- **Modal inicial "Mejore su experiencia"** (mostrar al entrar a `/usfq/dashboard`, con opción de cerrarlo):
  - Título: `Mejore su experiencia`
  - Texto: "Por favor indique si podemos utilizar análisis de terceros y cookies no esenciales para mejorar su experiencia y sus aplicaciones. Si está de acuerdo, los datos que recopilemos a través de estas herramientas pueden ser almacenados y procesados en cualquier país en el que Ellucian o sus subencargados tienen instalaciones o personal, incluyendo EE. UU. Lea el aviso de privacidad de Ellucian para obtener más información sobre las cookies y los análisis." + enlace `Aviso de privacidad de Ellucian`.
  - Botones: `No, gracias` (secundario) y `Acepto` (primario rojo USFQ). Al hacer clic se cierra el modal.
  - Pie: `© 2013-2025 Ellucian Company L.P. y sus afiliados. Todos los derechos reservados.`
- **Modal "Configuración de idioma"** (desde menú Herramientas): selector de idioma (Español) + botón `Guardar`.
- **Modal "Atajos del teclado"** (desde menú Herramientas): lista simple de atajos.
- **Modal "Acerca de"** (desde menú Herramientas): información básica de la demo.

## 5. CONEXIÓN AL KÁRDEX (SIN ROMPER REGLAS PREVIAS)
- Al hacer clic en la tarjeta **"Trabajo del curso / Kárdex Académico"** (o botón interno), navegar a `/kardex`.
- En `/kardex` mantener EXACTAMENTE lo ya aprobado:
  - Navbar oscuro `navbar-dark bg-negro-escamas fixed-top` con "Kárdex Académico", "Bienvenido, María Jose Barona Marcial", avatar y botón "Salir".
  - SOLO los 2 tabs originales: `Kardex por Materia` y `Kardex Seguimiento Académico`.
  - Estilo claro Bootstrap original (`table table-striped`, encabezados `bg-secondary text-white`), SIN modo oscuro en tablas ni checks verdes.
  - NO renderizar "Avance Curricular por Semestre" ni `curriculumScreensData.js` ni `midtermImageData`.
  - Pendientes/en curso: `<span class="text-danger">*</span>` en Nota y `En Progreso` en Origen.
  - Ajustes de notas: Cultura Gastronómica (GST 0010) con `A`; Emergencias de endodoncia 1 (ODT 4006) con `B`.

## 6. VERIFICACIÓN FINAL
- Flujo navegable completo: `/login` → `/auth/microsoft` → `/sharepoint` → `/dragonspace` (modal Apps → clic Banner) → `/usfq/dashboard` → clic Kárdex → `/kardex`.
- `vercel.json` con rewrite a `/index.html`.
- `npm run build` compila sin errores.