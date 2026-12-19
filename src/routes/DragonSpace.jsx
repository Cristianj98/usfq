import { useState } from "react";
import SuiteBar, { AppsModal, SuiteRail } from "../components/SuiteBar";

const micrositios = ["CORA", "GAIAS Europa", "USFQ Galápagos y Galapagos Science Center"];

const oficinas = [
  "Alumni",
  "Decanato de Artes Liberales",
  "Decanato de Estudiantes",
  "Food Service",
  "Oficina de Registro",
  "PASEM",
  "Programas Internacionales (OPI)",
  "Vicepresidencia de Investigación y Posicionamiento",
];

const featuredNews = {
  title: "Elecciones GOBE USFQ 2027",
  gradient: "linear-gradient(135deg, #111827, #4b5563)",
};

const destacadas = [
  {
    id: "seguridad",
    autor: "Operaciones",
    titulo: "Recomendaciones de Seguridad",
    texto: "",
    fecha: "Publicado el 4 de diciembre.",
    dia: "4 de diciembre",
    vistas: "57 visualizaciones",
  },
  {
    id: "modulo-d",
    autor: "Oficina de Registro",
    titulo: "Registro de materias en línea - Módulo D",
    texto:
      "Nuevo período de registro para materias en línea del Módulo D La Oficina de Registro informa que, debido al alto volumen de solicitudes, se habilitará de manera anticipada el registro de materias en línea correspondientes al Módulo D (marzo a mayo d…",
    fecha: "Publicado el 30 de noviembre.",
    dia: "30 de noviembre",
    vistas: "440 visualizaciones",
  },
  {
    id: "cupo",
    autor: "Oficina de Registro",
    titulo: "¿Necesitas cupo en una materia?",
    texto:
      "¿Necesitas cupo en una materia? Recuerda que la Oficina de Registro no asigna cupos en materias. La disponibilidad y aprobación de cupos es administrada directamente por la coordinación académica de cada área. Para gestionar tu solicitud, comunícate…",
    fecha: "Publicado el 19 de noviembre.",
    dia: "19 de noviembre",
    vistas: "663 visualizaciones",
  },
  {
    id: "registro-ss",
    autor: "Oficina de Registro",
    titulo: "Registro de materias - Segundo Semestre 2026/2027",
    texto:
      "🐉 Queridos Dragones: ¡Se acerca el proceso de registro de materias para el Segundo Semestre 2026/2027! Tomen en cuenta las siguientes fechas importantes: Publicación de Turnos de Inscripción: lunes, 09 de noviembre de 2026. Fechas de publicación de…",
    fecha: "Publicado el 4 de noviembre.",
    dia: "4 de noviembre",
    vistas: "4098 visualizaciones",
  },
];

const noticias = [
  {
    id: "dragones",
    sitio: "DragonSpace",
    titulo: "🐉💙 Dragones por Manabí",
    dia: "hace 3 días",
    vistas: "32 visualizaciones",
  },
  {
    id: "cocoa",
    sitio: "DragonSpace",
    titulo: "El talento del COCOA brilla en El Ojo de Iberoamérica",
    dia: "hace 3 días",
    vistas: "53 visualizaciones",
  },
  {
    id: "cadi",
    sitio: "DragonSpace",
    titulo:
      "El CADI gana el concurso de pabellones de la BAQ con una propuesta para El Ejido",
    dia: "1 de diciembre",
    vistas: "146 visualizaciones",
  },
  {
    id: "docente",
    sitio: "DragonSpace",
    titulo: "El Docente Aumentado:",
    dia: "1 de diciembre",
    vistas: "56 visualizaciones",
  },
  {
    id: "last-call",
    sitio: "DragonSpace",
    titulo: "Last Call!",
    dia: "30 de noviembre",
    vistas: "56 visualizaciones",
  },
  {
    id: "encendida",
    sitio: "DragonSpace",
    titulo: "Encendida Árbol",
    dia: "27 de noviembre",
    vistas: "94 visualizaciones",
  },
  { id: "gobe-2027", sitio: "DragonSpace", titulo: "Elecciones GOBE USFQ 2027" },
  { id: "gracias", sitio: "DragonSpace", titulo: "¡Gracias por cruzar seguro!" },
  { id: "cursos", sitio: "DragonSpace", titulo: "Cursos Interdisciplinarios" },
  {
    id: "ideas-ia",
    sitio: "DragonSpace",
    titulo:
      "¡Convierte tus ideas en proyectos reales con inteligencia artificial!",
  },
  {
    id: "koya",
    sitio: "CORA",
    titulo:
      "Orgullo Dragón: Koya Shugulí recibe la Condecoración al Mérito Dolores Cacuango",
  },
  { id: "revenue", sitio: "DragonSpace", titulo: "Revenue Management" },
];

const comidas = [
  "Menú del día 18 DIC - Vía bonita",
  "Especial del día 18 DIC - Ápice",
  "Menú del día 17 DIC - Vía bonita",
  "Visitar todos los establecimientos",
];

const artesLiberales = [
  {
    id: "motor",
    titulo: "El motor de nuestra filosofía",
    texto:
      "El Colegio General forma seres humanos creativos, libres e innovadores. Es el espacio donde los estudiantes exploran diversas áreas del conocimiento, construyen pensamiento crítico y fortalecen su capacidad de acción en el mundo.",
    icon: "fa-solid fa-compass",
  },
  {
    id: "pilares",
    titulo: "Libertad, Verdad, Bondad y Belleza",
    texto:
      "Estos cuatro pilares guían nuestra manera de aprender y enseñar. Son principios universales que permiten a cada estudiante vivir con ética, creatividad y humanidad.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    id: "libertad",
    titulo: "La esencia de la libertad en la educación",
    texto:
      "Las Artes Liberales son el corazón de la USFQ: disciplinas que liberan al ser humano, le impulsan a conocerse, crear y alcanzar su máximo potencial.",
    icon: "fa-solid fa-feather",
  },
];

const quickLinks = [
  { id: "humans", label: "Humans full of", icon: "fa-solid fa-fingerprint" },
  { id: "empleo", label: "Bolsa de Empleo", icon: "fa-solid fa-briefcase" },
  {
    id: "consentimientos",
    label: "Consentimientos de Datos",
    icon: "fa-solid fa-file-signature",
  },
  { id: "estudiantes", label: "Estudiantes", icon: "fa-solid fa-user-graduate" },
  {
    id: "privacidad",
    label: "Políticas de Privacidad de la Comunidad",
    icon: "fa-solid fa-shield-halved",
  },
  {
    id: "tutoriales",
    label: "Mira los tutoriales de DragonSpace",
    icon: "fa-solid fa-circle-play",
  },
  {
    id: "diners",
    label: "Aplica a tarjeta de crédito Diners Club USFQ",
    icon: "fa-solid fa-credit-card",
  },
];

const categorias = [
  "Sala de Comunicación",
  "Oficina de Registro",
  "Alumni",
  "GAIAS Europa",
  "Operaciones",
  "Marketplace",
];

const masVistas = [
  {
    id: "more-useful",
    sitio: "DragonSpace",
    titulo: "MORE USEFUL FEEDBACK",
    autor: "Marketing Digital",
    fecha: "Editado a las 6 nov 2026",
  },
  {
    id: "calendario",
    sitio: "Oficina de Registro",
    titulo: "Calendario exámenes finales - Primer Semestre 2025/2026",
    autor: "Anthony Loján",
    fecha: "Editado a las 21 oct 2026",
  },
  {
    id: "registro-materias",
    sitio: "Oficina de Registro",
    titulo: "Registro de materias - Segundo Semestre 2026/2027",
    autor: "Anthony Loján",
    fecha: "Editado a las 17 nov 2026",
  },
  {
    id: "excalibur",
    sitio: "DragonSpace",
    titulo: "Excalibur: imagina, crea y atrévete",
    autor: "Franco López Hidalgo",
    fecha: "Editado a las 4 feb 2026",
  },
  {
    id: "gobe-2026",
    sitio: "DragonSpace",
    titulo: "Elecciones GOBE USFQ 2026",
    autor: "Franco López Hidalgo",
    fecha: "Editado a las 27 nov 2025",
  },
  {
    id: "usfq",
    sitio: "Universidad San Francisco de Quito",
    titulo: "DragonSpace",
    autor: "",
    fecha: "",
  },
];

function CommandBar({ extra = false }) {
  return (
    <div className="sp-commandbar" role="toolbar" aria-label="Comandos">
      <button type="button" className="sp-command">
        Descubrir
      </button>
      <button type="button" className="sp-command">
        Publicar
      </button>
      <button type="button" className="sp-command">
        Compilar
      </button>
      <button type="button" className="sp-command">
        OneDrive
      </button>
      {extra ? (
        <button type="button" className="sp-command">
          Más
        </button>
      ) : null}
    </div>
  );
}

export default function DragonSpace() {
  const [appsOpen, setAppsOpen] = useState(false);

  return (
    <div className="sp-screen">
      <SuiteBar title="DragonSpace" onWaffle={() => setAppsOpen(true)} />

      <div className="sp-body">
        <SuiteRail activeId="apps" onApps={() => setAppsOpen(true)} />

        <main className="sp-main">
          <CommandBar extra />

          <div className="sp-subhead">
            <span className="sp-site-badge" aria-hidden="true">
              <i className="fa-solid fa-dragon"></i>
            </span>
            <span className="sp-site-name">DragonSpace</span>
          </div>
          <h1 className="ds-title">DragonSpace - Inicio</h1>

          <section className="ds-section">
            <h2 className="ds-heading">Micrositios</h2>
            <div className="ds-quick-grid ds-quick-grid--3">
              {micrositios.map((item) => (
                <button key={item} type="button" className="ds-quick-card">
                  <span
                    className="ds-quick-icon"
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(135deg, #0f766e, #14b8a6)",
                    }}
                  >
                    <i className="fa-solid fa-globe"></i>
                  </span>
                  <span className="ds-quick-label">{item}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <h2 className="ds-heading">Oficinas departamentales</h2>
            <div className="ds-quick-grid">
              {oficinas.map((item) => (
                <button key={item} type="button" className="ds-quick-card">
                  <span
                    className="ds-quick-icon"
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(135deg, #1f2937, #4b5563)",
                    }}
                  >
                    <i className="fa-solid fa-building"></i>
                  </span>
                  <span className="ds-quick-label">{item}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <div className="ds-video" role="img" aria-label="USFQ RECAP 2026, 2:40">
              <span className="ds-video-play" aria-hidden="true">
                <i className="fa-solid fa-play"></i>
              </span>
              <div className="ds-video-meta">
                <h2 className="ds-heading ds-heading--light">USFQ RECAP 2026</h2>
                <span className="ds-video-duration">2:40</span>
              </div>
            </div>
          </section>

          <section className="ds-section">
            <h2 className="ds-heading">Noticias USFQ</h2>

            <article className="ds-featured">
              <div
                className="ds-featured-thumb"
                style={{ background: featuredNews.gradient }}
                aria-hidden="true"
              >
                <i className="fa-solid fa-landmark"></i>
              </div>
              <div className="ds-featured-body">
                <span className="ds-chip">Destacado</span>
                <h3>{featuredNews.title}</h3>
              </div>
            </article>

            <ul className="ds-news-list">
              {destacadas.map((item) => (
                <li key={item.id} className="ds-news-row">
                  <div className="ds-news-thumb" aria-hidden="true"></div>
                  <div className="ds-news-info">
                    <span className="ds-news-author">{item.autor}</span>
                    <h3>{item.titulo}</h3>
                    {item.texto ? (
                      <p className="ds-news-excerpt">{item.texto}</p>
                    ) : null}
                    <p className="ds-news-date">
                      {item.fecha} {item.dia} · {item.vistas}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="ds-block-head">
              <h2 className="ds-heading">Noticias USFQ</h2>
              <button type="button" className="sp-ver-todo">
                Ver todo
              </button>
            </div>

            <div className="ds-news-grid">
              {noticias.map((item) => (
                <article key={item.id} className="ds-news-card">
                  <div className="ds-news-card-thumb" aria-hidden="true"></div>
                  <span className="ds-news-card-site">{item.sitio}</span>
                  <h3>{item.titulo}</h3>
                  {item.dia ? (
                    <p className="ds-news-date">
                      {item.dia} · {item.vistas}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <div className="ds-block-head">
              <h2 className="ds-heading">San Francisco Food Service</h2>
              <button type="button" className="sp-ver-todo">
                Ver todo
              </button>
            </div>
            <div className="ds-food-grid">
              {comidas.map((item) => (
                <button key={item} type="button" className="ds-food-card">
                  <span
                    className="ds-food-icon"
                    aria-hidden="true"
                    style={{
                      background: "linear-gradient(135deg, #b45309, #f59e0b)",
                    }}
                  >
                    <i className="fa-solid fa-utensils"></i>
                  </span>
                  <span className="ds-quick-label">{item}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <h2 className="ds-heading">ARTES LIBERALES</h2>
            <div className="ds-artes-grid">
              {artesLiberales.map((item) => (
                <article key={item.id} className="ds-artes-card">
                  <span className="ds-artes-icon" aria-hidden="true">
                    <i className={item.icon}></i>
                  </span>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <div className="ds-links-row">
              {quickLinks.map((link) => (
                <button key={link.id} type="button" className="ds-link-card">
                  <i className={link.icon} aria-hidden="true"></i>
                  <span>{link.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <h2 className="ds-heading">Categorías de noticia</h2>
            <div className="ds-chips">
              {categorias.map((item) => (
                <button key={item} type="button" className="ds-chip ds-chip--button">
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="ds-section">
            <div className="ds-block-head">
              <h2 className="ds-heading">Noticias más vistas</h2>
              <button type="button" className="sp-ver-todo">
                Ver todo
              </button>
            </div>
            <ul className="ds-top-list">
              {masVistas.map((item) => (
                <li key={item.id} className="ds-top-row">
                  <div className="ds-news-thumb" aria-hidden="true"></div>
                  <div className="ds-news-info">
                    <span className="ds-news-author">{item.sitio}</span>
                    <h3>{item.titulo}</h3>
                    {item.autor ? (
                      <p className="ds-news-date">
                        {item.autor} · {item.fecha}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <footer className="ds-footer">
            <span className="ds-footer-logo" aria-hidden="true">
              <i className="fa-solid fa-dragon"></i>
            </span>
            <span className="ds-footer-name">
              Universidad San Francisco de Quito
            </span>
          </footer>
        </main>
      </div>

      {appsOpen ? <AppsModal onClose={() => setAppsOpen(false)} /> : null}
    </div>
  );
}
