import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SuiteBar, { StudentCard } from "../components/SuiteBar";

const railItems = [
  { id: "inicio", label: "Inicio", icon: "fa-solid fa-house" },
  { id: "contenido", label: "Mi contenido", icon: "fa-solid fa-folder" },
  { id: "personas", label: "Personas", icon: "fa-solid fa-user-group" },
  { id: "favoritos", label: "Favoritos", icon: "fa-solid fa-star" },
  { id: "sitios", label: "Librerías / Sitios", icon: "fa-solid fa-book" },
  { id: "papelera", label: "Papelera", icon: "fa-solid fa-trash" },
];

const typeFilters = [
  { id: "word", label: "Word", icon: "fa-solid fa-file-word", color: "#2b579a" },
  { id: "excel", label: "Excel", icon: "fa-solid fa-file-excel", color: "#217346" },
  {
    id: "powerpoint",
    label: "PowerPoint",
    icon: "fa-solid fa-file-powerpoint",
    color: "#d24726",
  },
  { id: "pdf", label: "PDF", icon: "fa-solid fa-file-pdf", color: "#d93025" },
];

const forYouCards = [
  {
    id: "presentation-1",
    icon: "fa-solid fa-file-powerpoint",
    color: "#d24726",
    title: "Presentation 1",
    meta: "editado recientemente",
    date: "4 dic",
  },
  {
    id: "oclusion",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    title: "Oclusión Y Diagnóstico En Rehabilitación Or...",
    meta: "MARIA JOSE NARANJO CABEZAS compartió esto...",
    date: "1 dic",
  },
];

// Demo rows only: no backend, filtering happens in the browser.
const recentFiles = [
  {
    id: "practica-preclinico",
    nombre: "PRACTICA PRECLINICO DE ENDOD...",
    tipo: "pdf",
    icon: "fa-solid fa-file-pdf",
    color: "#d93025",
    abierto: "Archivos de Helen Samantha Collaguazo F...",
    propietario: "Helen Samantha Collaguazo...",
    actividad: "El mar a las 22:21",
  },
  {
    id: "presentation-1",
    nombre: "Presentation 1",
    tipo: "powerpoint",
    icon: "fa-solid fa-file-powerpoint",
    color: "#d24726",
    abierto: "Archivos de Aileen Fernanda Acosta Napa",
    propietario: "Aileen Fernanda Acosta Napa",
    actividad: "4 dic · Lesly Noemí...",
  },
  {
    id: "oclusion",
    nombre: "Oclusión Y Diagnóstico En Rehabilit...",
    tipo: "word",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    abierto: "Archivos de MARIA JOSE NARANJO CABE...",
    propietario: "MARIA JOSE NARANJO...",
    actividad: "2 dic",
  },
  {
    id: "okenson",
    nombre: "OKENSON",
    tipo: "word",
    icon: "fa-solid fa-file-word",
    color: "#2b579a",
    abierto: "Archivos de MARIA JOSE NARANJO CABE...",
    propietario: "MARIA JOSE NARANJO...",
    actividad: "5 nov",
  },
  {
    id: "copia-horario1",
    nombre: "Copia de Horario1",
    tipo: "excel",
    icon: "fa-solid fa-file-excel",
    color: "#217346",
    abierto: "Mis archivos",
    propietario: "María Jose Barona Marcial",
    actividad: "13 jul",
  },
];

function preventNavigation(event) {
  event.preventDefault();
}

export default function SharePoint() {
  const navigate = useNavigate();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [typeFilter, setTypeFilter] = useState(null);
  const [query, setQuery] = useState("");

  const visibleFiles = recentFiles.filter((file) => {
    const matchesType = !typeFilter || file.tipo === typeFilter;
    const needle = query.trim().toLowerCase();
    const matchesQuery =
      !needle ||
      [file.nombre, file.propietario, file.abierto].some((value) =>
        value.toLowerCase().includes(needle),
      );
    return matchesType && matchesQuery;
  });

  function toggleTypeFilter(type) {
    setTypeFilter((current) => (current === type ? null : type));
  }

  return (
    <div className="sp-screen">
      <SuiteBar title="OneDrive" />
      {bannerVisible ? (
        <div className="sp-notice">
          <p className="sp-notice-text">
            Mantenga OneDrive completamente optimizado. Seleccionar Permitir para
            conectarse a dispositivos locales para que todo siga funcionando con
            rapidez.{" "}
            <a href="#" onClick={preventNavigation}>
              Más información
            </a>
          </p>
          <div className="sp-notice-actions">
            <button
              type="button"
              className="sp-btn-primary"
              onClick={() => setBannerVisible(false)}
            >
              Permitir
            </button>
            <button
              type="button"
              className="sp-notice-close"
              aria-label="Cerrar aviso"
              onClick={() => setBannerVisible(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      ) : null}

      <div className="sp-body">
        <nav className="sp-rail" aria-label="Navegación">
          {railItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sp-rail-item${item.id === "inicio" ? " sp-rail-item--active" : ""}`}
              aria-current={item.id === "inicio" ? "page" : undefined}
            >
              <i className={item.icon} aria-hidden="true"></i>
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            className="sp-rail-item sp-rail-item--portal"
            onClick={() => navigate("/dragonspace")}
          >
            <i className="fa-solid fa-dragon" aria-hidden="true"></i>
            <span>Portal USFQ / DragonSpace</span>
          </button>
        </nav>

        <main className="sp-main">
          <StudentCard actions />

          <section className="sp-section">
            <div className="sp-section-head">
              <h2>Para ti</h2>
              <button type="button" className="sp-create-btn">
                <i className="fa-solid fa-plus" aria-hidden="true"></i> Crear o
                cargar
              </button>
            </div>
            <div className="sp-cards-row">
              {forYouCards.map((card) => (
                <article key={card.id} className="sp-file-card">
                  <i
                    className={`${card.icon} sp-file-card-icon`}
                    style={{ color: card.color }}
                    aria-hidden="true"
                  ></i>
                  <span className="sp-file-card-title">{card.title}</span>
                  <span className="sp-file-card-meta">{card.meta}</span>
                  <span className="sp-file-card-footer">
                    <span className="sp-file-card-meta">{card.date}</span>
                    <button type="button" className="sp-btn-secondary sp-btn-small">
                      Abrir
                    </button>
                  </span>
                </article>
              ))}
            </div>
          </section>

          <section className="sp-section">
            <div className="sp-section-head">
              <h2>Reciente</h2>
            </div>
            <div className="sp-filter-bar">
              {typeFilters.map((filter) => {
                const active = typeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`sp-type-btn${active ? " sp-type-btn--active" : ""}`}
                    onClick={() => toggleTypeFilter(filter.id)}
                    aria-pressed={active}
                  >
                    <i
                      className={filter.icon}
                      style={{ color: active ? "#ffffff" : filter.color }}
                      aria-hidden="true"
                    ></i>
                    {filter.label}
                  </button>
                );
              })}
              <input
                className="sp-filter-input"
                type="search"
                placeholder="Filtrar por nombre o persona"
                aria-label="Filtrar por nombre o persona"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            {visibleFiles.length > 0 ? (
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
                    {visibleFiles.map((file) => (
                      <tr key={file.id}>
                        <td>
                          <span className="sp-file-name">
                            <i
                              className={file.icon}
                              style={{ color: file.color }}
                              aria-hidden="true"
                            ></i>
                            {file.nombre}
                          </span>
                        </td>
                        <td>{file.abierto}</td>
                        <td>{file.propietario}</td>
                        <td>{file.actividad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="sp-empty">No se encontraron archivos.</p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
