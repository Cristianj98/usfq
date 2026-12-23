import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { gradesData } from "../data/gradesData";

// Case- and accent-insensitive normalization for the course search box.
function normalize(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Banner-style dialog reusing the existing .bd-overlay / .bd-modal patterns.
function DetailsModal({ title, onClose, children, footer }) {
  return (
    <div
      className="bd-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="bd-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="bd-modal-head">
          <h2 className="bd-modal-title">{title}</h2>
          <button
            type="button"
            className="bd-modal-close"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <div className="bd-modal-body">{children}</div>
        {footer ? <div className="bd-modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

function DetailRows({ rows }) {
  return (
    <div className="cg-details-grid">
      {rows.map((row) => (
        <div className="cg-detail" key={row.label}>
          <span className="cg-detail-label">{row.label}</span>
          <span className="cg-detail-value">{row.value ?? ""}</span>
        </div>
      ))}
    </div>
  );
}

export default function Calificaciones() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [term, setTerm] = useState(gradesData.defaultTermCode);
  const [level, setLevel] = useState(gradesData.selectedLevel);
  const [slide, setSlide] = useState(0);
  const [details, setDetails] = useState(null); // "gpa" | "curriculum" | null
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function closeMenus() {
    setMenuOpen(false);
    setToolsOpen(false);
    setUserOpen(false);
  }

  // Selected term object (falls back to the first term on unknown codes).
  const selectedTerm = useMemo(
    () => gradesData.terms.find((option) => option.code === term) ?? gradesData.terms[0],
    [term],
  );

  const filteredCourses = useMemo(() => {
    const needle = normalize(query.trim());
    if (!needle) {
      return selectedTerm.courses;
    }
    return selectedTerm.courses.filter(
      (course) =>
        normalize(course.title).includes(needle) ||
        normalize(course.subjectCode).includes(needle),
    );
  }, [query, selectedTerm]);

  const isGpaSlide = slide === 0;

  return (
    <div className="bd-screen" onClick={closeMenus}>
      <header className="bd-header" onClick={(event) => event.stopPropagation()}>
        <div className="bd-header-left">
          <button
            type="button"
            className="bd-icon-btn"
            aria-label="Menú de Banner. La tecla de atajo es Alt+M"
            title="Menú de Banner Alt+M"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className="fa-solid fa-bars" aria-hidden="true"></i>
            <span>Banner</span>
          </button>
          <button
            type="button"
            className="bd-brand"
            aria-label="Inicio"
            title="Inicio"
            onClick={() => navigate("/usfq/dashboard")}
          >
            <i className="fa-solid fa-house" aria-hidden="true"></i>
          </button>
          {menuOpen ? (
            <div className="bd-dropdown-menu bd-dropdown-menu--left">
              <button
                type="button"
                className="bd-dropdown-item"
                onClick={() => setMenuOpen(false)}
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                Banner
              </button>
            </div>
          ) : null}
        </div>

        <div className="bd-header-right">
          <div className="bd-dropdown">
            <button
              type="button"
              className="bd-header-btn"
              aria-label="Herramientas. El atajo es Alt+L"
              title="Herramientas Alt+L"
              onClick={() => {
                setToolsOpen((open) => !open);
                setUserOpen(false);
              }}
            >
              <i className="fa-solid fa-gear" aria-hidden="true"></i>
            </button>
            {toolsOpen ? (
              <div className="bd-dropdown-menu">
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={() => setToolsOpen(false)}
                >
                  Configuración de idioma
                </button>
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={() => setToolsOpen(false)}
                >
                  Acerca de
                </button>
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={() => setToolsOpen(false)}
                >
                  Atajos del teclado
                </button>
              </div>
            ) : null}
          </div>

          <div className="bd-dropdown">
            <button
              type="button"
              className="bd-header-btn"
              aria-label="Perfil. El atajo es Alt+P"
              title="Perfil Alt+P"
              onClick={() => {
                setUserOpen((open) => !open);
                setToolsOpen(false);
              }}
            >
              <i className="fa-solid fa-user" aria-hidden="true"></i>
            </button>
            {userOpen ? (
              <div className="bd-dropdown-menu bd-dropdown-menu--right">
                <div className="bd-dropdown-profile-name">
                  {gradesData.student.nombre}
                </div>
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={handleLogout}
                >
                  <i
                    className="fa-solid fa-right-from-bracket"
                    aria-hidden="true"
                  ></i>
                  Salir
                </button>
              </div>
            ) : null}
          </div>

          <span className="bd-username">{gradesData.student.nombre}</span>

          <span
            className="bd-bell"
            title="Notificaciones Alt+N"
            aria-label="0 Notificaciones"
          >
            <i className="fa-solid fa-bell" aria-hidden="true"></i>
            <span className="bd-badge">0</span>
          </span>
        </div>
      </header>

      <nav className="cg-crumb-band" aria-label="Miga de pan">
        <div className="cg-crumb-title">{gradesData.pageTitle}</div>
        <div className="cg-crumb-row">
          <span className="cg-crumb-leaf">{gradesData.breadcrumb}</span>
          <i
            className="fa-solid fa-chevron-right cg-crumb-sep"
            aria-hidden="true"
          ></i>
        </div>
      </nav>

      <main className="bd-main">
        <h1 className="cg-page-title">{gradesData.pageTitle}</h1>

        <div className="cg-controls">
          <div className="cg-control">
            <label htmlFor="cg-term">Periodo</label>
            <select
              id="cg-term"
              className="cg-select"
              value={term}
              onChange={(event) => {
                setTerm(event.target.value);
                setExpandedId(null);
              }}
            >
              {gradesData.terms.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="cg-control">
            <label htmlFor="cg-level">Nivel</label>
            <select
              id="cg-level"
              className="cg-select"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              {gradesData.levels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <section className="cg-carousel" aria-label="Detalles académicos">
          <div className="cg-carousel-head">
            <h2 className="cg-carousel-title">
              {isGpaSlide ? gradesData.gpaSummary.title : gradesData.curriculum.title}
            </h2>
            <button
              type="button"
              className="cg-details-link"
              onClick={() => setDetails(isGpaSlide ? "gpa" : "curriculum")}
            >
              Ver detalles
            </button>
          </div>

          {isGpaSlide ? (
            <div className="cg-gpa-grid">
              {gradesData.gpaSummary.types.map((type) => (
                <div className="cg-gpa-item" key={type.key}>
                  <div className="cg-gpa-value">{type.value}</div>
                  <div className="cg-gpa-label">{type.label}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="cg-curriculum-grid">
              {gradesData.curriculum.fields.map((field) => (
                <div className="cg-curriculum-field" key={field.label}>
                  <span className="cg-field-label">{field.label}</span>
                  <span className="cg-field-value">{field.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="cg-dots">
            <button
              type="button"
              className={`cg-dot${slide === 0 ? " cg-dot--active" : ""}`}
              aria-label="Diapositiva 1: Resumen del PGA"
              aria-pressed={slide === 0}
              onClick={() => setSlide(0)}
            >
              1
            </button>
            <button
              type="button"
              className={`cg-dot${slide === 1 ? " cg-dot--active" : ""}`}
              aria-label="Diapositiva 2: Currículo principal"
              aria-pressed={slide === 1}
              onClick={() => setSlide(1)}
            >
              2
            </button>
          </div>
        </section>

        <div className="cg-section-head">
          <h2 className="cg-section-title">{gradesData.courseWorkTitle}</h2>
          <input
            type="search"
            className="cg-search"
            aria-label="Buscar trabajo del curso"
            placeholder={gradesData.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {filteredCourses.length === 0 ? (
          <p className="cg-empty">No se encontró el trabajo del curso.</p>
        ) : (
          <div className="cg-courses">
            {filteredCourses.map((course) => {
              const expanded = expandedId === course.id;
              const detailsId = `cg-details-${course.id}`;
              return (
                <div className="cg-course" key={course.id}>
                  <button
                    type="button"
                    className="cg-course-toggle"
                    aria-expanded={expanded}
                    aria-controls={detailsId}
                    onClick={() =>
                      setExpandedId(expanded ? null : course.id)
                    }
                  >
                    <i
                      className="fa-solid fa-chevron-right cg-course-arrow"
                      aria-hidden="true"
                    ></i>
                    <span className="cg-course-title">{course.title}</span>
                    <span className="cg-course-code">{course.subjectCode}</span>
                    <span className="cg-course-hours">
                      Horas intentadas: {course.hoursAttempted}
                    </span>
                    <span className="cg-grade">
                      <span className="cg-grade-circle">{course.finalGrade}</span>
                      <span className="cg-grade-label">Calificación final</span>
                    </span>
                  </button>

                  {expanded ? (
                    <div className="cg-course-details" id={detailsId}>
                      <DetailRows
                        rows={[
                          {
                            label: "Calificación parcial",
                            value: course.midtermGrade,
                          },
                          { label: "Campus", value: course.campus },
                          {
                            label: "Horas ganadas",
                            value: course.hoursEarned,
                          },
                          { label: "Horas del PGA", value: course.gpaHours },
                          {
                            label: "Puntos de calidad",
                            value: course.qualityPoints,
                          },
                          { label: "NRC", value: course.nrc },
                          { label: "Periodo", value: course.period },
                          { label: "Nivel", value: course.level },
                          {
                            label: "Comentarios detallados de la calificación",
                            value: course.comments,
                          },
                        ]}
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="bd-footer">{gradesData.footer}</footer>

      {details === "gpa" ? (
        <DetailsModal
          title={gradesData.gpaSummary.title}
          onClose={() => setDetails(null)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setDetails(null)}
              >
                Cerrar
              </button>
            </div>
          }
        >
          <h3 className="cg-modal-subtitle">Periodo seleccionado</h3>
          <DetailRows rows={selectedTerm.gpaDetails} />
          <h3 className="cg-modal-subtitle">Resumen del PGA</h3>
          <DetailRows
            rows={gradesData.gpaSummary.types.map((type) => ({
              label: type.label,
              value: type.value,
            }))}
          />
        </DetailsModal>
      ) : null}

      {details === "curriculum" ? (
        <DetailsModal
          title={gradesData.curriculum.title}
          onClose={() => setDetails(null)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setDetails(null)}
              >
                Cerrar
              </button>
            </div>
          }
        >
          <DetailRows rows={gradesData.curriculum.fields} />
        </DetailsModal>
      ) : null}
    </div>
  );
}
