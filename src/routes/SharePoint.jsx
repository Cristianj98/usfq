import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SuiteBar, { AppsModal, SuiteRail } from "../components/SuiteBar";

// "Estas son las novedades" — captured news cards.
const news = [
  {
    id: "dragones",
    title: "🐉💙 Dragones por Manabí",
    autor: "Marketing Digital",
    sitio: "DragonSpace",
    fecha: "El mié a las 10:28",
    meGusta: "1 me gusta",
    icon: "fa-solid fa-dragon",
    gradient: "linear-gradient(135deg, #1f6feb, #7c3aed)",
  },
  {
    id: "cocoa",
    title: "El talento del COCOA brilla en El Ojo de Iberoamérica",
    autor: "Marketing Digital",
    sitio: "DragonSpace",
    fecha: "El mié a las 9:33",
    meGusta: "1 me gusta",
    icon: "fa-solid fa-trophy",
    gradient: "linear-gradient(135deg, #b45309, #f59e0b)",
  },
];

// "Sitios recientes": each captured card holds its own activity list.
const recentSites = [
  {
    id: "dragonspace",
    title: "DragonSpace",
    abierto: "Abierto el hace 11 min",
    route: "/dragonspace",
    gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
    initial: "DS",
    activity: [
      { label: "Servicios", mark: "Tú lo vio" },
      { label: "MORE USEFUL FEEDBACK", mark: "Tú lo vio" },
      { label: "Workplace", mark: "Es tendencia" },
    ],
  },
  {
    id: "galapagos",
    title: "USFQ Galápagos",
    abierto: "Abierto el hace 11 min",
    gradient: "linear-gradient(135deg, #0369a1, #38bdf8)",
    initial: "UG",
    activity: [
      { label: "Home", mark: "Es tendencia" },
      { label: "Viaje a Galápagos", mark: "Es tendencia" },
    ],
  },
  {
    id: "portal-doc",
    title: "Portal Documental USFQ",
    abierto: "Abierto el hace 13 min",
    gradient: "linear-gradient(135deg, #6d28d9, #a78bfa)",
    initial: "PD",
    activity: [{ label: "Estudiantes", mark: "Tú lo vio" }],
  },
  {
    id: "cadi",
    title: "CADI USFQ",
    abierto: "Abierto el hace 18 min",
    gradient: "linear-gradient(135deg, #be123c, #fb7185)",
    initial: "CA",
    activity: [{ label: "", mark: "No hay actividad reciente" }],
  },
  {
    id: "estudiantes-graduados",
    title: "Estudiantes y Graduados",
    abierto: "Abierto el 1 oct 2025",
    gradient: "linear-gradient(135deg, #15803d, #4ade80)",
    initial: "EG",
    activity: [
      { label: "gemini_generated_video_5902dfe4", mark: "Es tendencia" },
      { label: "clipboard", mark: "Es tendencia" },
      { label: "clipboard 3", mark: "Es tendencia" },
    ],
  },
];

const coworkerUpdates = [
  {
    id: "pamela",
    initials: "PS",
    color: "#7c3aed",
    nombre: "Pamela Uchuari Silva",
    cantidad: "1 actualizaciones",
    items: [
      {
        titulo: "PRESENTACIÓN_PREGRADO_NORMAS_DE_CLÍNICA_ENERO_2026_OdontoUSFQ (1)",
        fecha: "4 sept",
        icon: "fa-solid fa-file-word",
        color: "#2b579a",
      },
    ],
  },
  {
    id: "maria-jose",
    initials: "M",
    color: "#0f766e",
    nombre: "María José Barona Marcial",
    cantidad: "3 actualizaciones",
    items: [
      {
        titulo: "UNIVERSIDAD SAN FRANCISCO DE QUITO",
        fecha: "15 abr",
        icon: "fa-solid fa-file-word",
        color: "#2b579a",
      },
      {
        titulo: "Copia de Practica6_cuestionario_6_resistencias-1",
        fecha: "15 mar",
        icon: "fa-solid fa-file-word",
        color: "#2b579a",
      },
      {
        titulo: "Practica2-cuestionario-2_Medios-1",
        fecha: "1 feb",
        icon: "fa-solid fa-file-word",
        color: "#2b579a",
      },
    ],
  },
  {
    id: "susana",
    initials: "SJ",
    color: "#b45309",
    nombre: "Susana Jara",
    cantidad: "1 actualizaciones",
    items: [
      {
        titulo: "Grupos de Emprendimeinto 2026 Ene-Mar",
        fecha: "18 ene",
        icon: "fa-solid fa-file-excel",
        color: "#217346",
      },
    ],
  },
];

const filterTabs = [
  { id: "all", label: "Todo" },
  { id: "files", label: "Archivos" },
  { id: "pages", label: "Páginas" },
  { id: "news", label: "Nuevas publicaciones" },
  { id: "lists", label: "Listas" },
];

// "Elementos recientes" rows straight from the capture.
const recentItems = [
  {
    id: "copia-practica6",
    nombre: "Copia de Practica6_cuestionario_6_resistencias-1",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "María José Barona Marcial",
    abierto: "hace 17 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "practica2",
    nombre: "Practica2-cuestionario-2_Medios-1",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "María José Barona Marcial",
    abierto: "hace 17 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "usfq",
    nombre: "UNIVERSIDAD SAN FRANCISCO DE QUITO",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "María José Barona Marcial",
    abierto: "hace 18 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "validacion",
    nombre: "Validación en el Mercado Final",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "Mateo David Montesdeoca Sarango",
    abierto: "hace 18 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "grupos",
    nombre: "Grupos de Emprendimeinto 2026 Ene-Mar",
    tipo: "files",
    icon: "fa-solid fa-file-excel",
    color: "#217346",
    propietario: "Susana Jara",
    abierto: "hace 18 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "taller7",
    nombre: "TALLER7 agosto 2024",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "María Mercedes Guachamin Valencia",
    abierto: "hace 18 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "taller6",
    nombre: "TALLER6 agosto 2024",
    tipo: "files",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    propietario: "María Mercedes Guachamin Valencia",
    abierto: "hace 17 min",
    actividad: "Lo ha abierto recientemente",
  },
  {
    id: "preclinico",
    nombre: "PRACTICA PRECLINICO DE ENDODONCIA",
    tipo: "files",
    icon: "fa-solid fa-file-pdf",
    color: "#d93025",
    propietario: "Helen Samantha Collaguazo Farinango",
    abierto: "El mar a las 22:21",
    actividad: "Lo ha abierto recientemente",
  },
];

function SectionHead({ title, verTodo = true }) {
  return (
    <div className="sp-section-head">
      <h2>{title}</h2>
      {verTodo ? (
        <button type="button" className="sp-ver-todo">
          Ver todo
        </button>
      ) : null}
    </div>
  );
}

function FavoriteButton({ label = "Agregar a Favoritos" }) {
  return (
    <button
      type="button"
      className="sp-fav-btn"
      aria-label={label}
      title={label}
    >
      <i className="fa-regular fa-star" aria-hidden="true"></i>
    </button>
  );
}

export default function SharePoint() {
  const navigate = useNavigate();
  const [appsOpen, setAppsOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const visibleItems = recentItems.filter((item) => {
    const matchesTab = filter === "all" || item.tipo === filter;
    const matchesQuery =
      !needle ||
      [item.nombre, item.propietario].some((value) =>
        value.toLowerCase().includes(needle),
      );
    return matchesTab && matchesQuery;
  });

  return (
    <div className="sp-screen">
      <SuiteBar title="SharePoint" onWaffle={() => setAppsOpen(true)} />

      <div className="sp-body">
        <SuiteRail activeId="home" onApps={() => setAppsOpen(true)} />

        <main className="sp-main">
          <header className="sp-page-head">
            <h1>Descubrir</h1>
            <div className="sp-page-actions">
              <button type="button" className="sp-page-btn">
                <i className="fa-solid fa-pen-to-square" aria-hidden="true"></i>
                Publicar
              </button>
              <button type="button" className="sp-page-btn">
                <i className="fa-solid fa-layer-group" aria-hidden="true"></i>
                Compilar
              </button>
              <button type="button" className="sp-page-btn">
                <i className="fa-solid fa-cloud" aria-hidden="true"></i>
                OneDrive
              </button>
            </div>
          </header>

          <section className="sp-section">
            <SectionHead title="Estas son las novedades" verTodo={false} />
            <div className="sp-news-grid">
              {news.map((item) => (
                <article key={item.id} className="sp-news-card">
                  <div
                    className="sp-news-thumb"
                    style={{ background: item.gradient }}
                    aria-hidden="true"
                  >
                    <i className={item.icon}></i>
                  </div>
                  <div className="sp-news-body">
                    <div className="sp-news-top">
                      <h3>{item.title}</h3>
                      <FavoriteButton />
                    </div>
                    <p className="sp-news-meta">
                      {item.autor} · {item.sitio}
                    </p>
                    <p className="sp-news-meta sp-news-meta--muted">
                      {item.fecha} · {item.meGusta}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="sp-section">
            <SectionHead title="Sitios recientes" />
            <div className="sp-site-grid">
              {recentSites.map((site) => (
                <article key={site.id} className="sp-site-card">
                  <div className="sp-site-head">
                    <span
                      className="sp-site-logo"
                      style={{ background: site.gradient }}
                      aria-hidden="true"
                    >
                      {site.initial}
                    </span>
                    <div className="sp-site-titles">
                      <button
                        type="button"
                        className="sp-site-title"
                        onClick={
                          site.route ? () => navigate(site.route) : undefined
                        }
                      >
                        {site.title}
                      </button>
                      <span className="sp-site-time">{site.abierto}</span>
                    </div>
                    <FavoriteButton />
                  </div>
                  <ul className="sp-site-activity">
                    {site.activity.map((entry, index) => (
                      <li key={`${site.id}-${index}`}>
                        <span className="sp-activity-label">
                          {entry.label ? `${entry.label} — ` : ""}
                          {entry.mark}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="sp-section">
            <SectionHead title="Actualizaciones de sus compañeros de trabajo" />
            <div className="sp-updates-grid">
              {coworkerUpdates.map((person) => (
                <article key={person.id} className="sp-update-card">
                  <header className="sp-update-head">
                    <span
                      className="sp-update-avatar"
                      style={{ backgroundColor: person.color }}
                      aria-hidden="true"
                    >
                      {person.initials}
                    </span>
                    <div>
                      <h3>{person.nombre}</h3>
                      <span className="sp-update-count">
                        {person.cantidad} · Ver todo
                      </span>
                    </div>
                  </header>
                  <ul className="sp-update-list">
                    {person.items.map((update) => (
                      <li key={update.titulo}>
                        <i
                          className={update.icon}
                          style={{ color: update.color }}
                          aria-hidden="true"
                        ></i>
                        <span className="sp-update-title">{update.titulo}</span>
                        <span className="sp-update-date">{update.fecha}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="sp-section">
            <SectionHead title="Elementos recientes" />
            <div className="sp-items-toolbar">
              <div className="sp-items-tabs" role="tablist" aria-label="Filtros">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    className={`sp-items-tab${filter === tab.id ? " sp-items-tab--active" : ""}`}
                    onClick={() => setFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <input
                className="sp-items-search"
                type="search"
                placeholder="Buscar por nombre o propietario"
                aria-label="Buscar por nombre o propietario"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            {visibleItems.length > 0 ? (
              <div className="sp-table-wrap">
                <table className="sp-table">
                  <thead>
                    <tr>
                      <th scope="col">Nombre</th>
                      <th scope="col">Abierto</th>
                      <th scope="col">Propietario</th>
                      <th scope="col">Actividad</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="sp-file-name">
                            <i
                              className={item.icon}
                              style={{ color: item.color }}
                              aria-hidden="true"
                            ></i>
                            <span>
                              <span className="sp-file-title">{item.nombre}</span>
                              <span className="sp-file-owner">
                                {item.propietario}
                              </span>
                            </span>
                          </span>
                        </td>
                        <td>{item.abierto}</td>
                        <td>{item.propietario}</td>
                        <td>
                          <span className="sp-activity-cell">
                            <i
                              className="fa-solid fa-eye"
                              aria-hidden="true"
                            ></i>
                            <span>
                              {item.actividad}
                              <span className="sp-activity-time">
                                {item.abierto}
                              </span>
                            </span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="sp-empty">No se encontraron elementos.</p>
            )}

            <div className="sp-items-footer">
              <button type="button" className="sp-page-btn">
                Mostrar más
              </button>
              <button type="button" className="sp-page-btn">
                <i className="fa-regular fa-star" aria-hidden="true"></i>
                Agregar a Favoritos
              </button>
            </div>
          </section>
        </main>
      </div>

      {appsOpen ? <AppsModal onClose={() => setAppsOpen(false)} /> : null}
    </div>
  );
}
