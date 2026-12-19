import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";

const COPYRIGHT =
  "© 2013-2025 Ellucian Company L.P. y sus afiliados. Todos los derechos reservados.";

const tools = [
  { id: "idioma", label: "Configuración de idioma", icon: "fa-solid fa-language" },
  { id: "acerca", label: "Acerca de", icon: "fa-solid fa-circle-info" },
  { id: "atajos", label: "Atajos del teclado", icon: "fa-solid fa-keyboard" },
];

const tiles = [
  {
    id: "kardex",
    icon: "fa-solid fa-graduation-cap",
    title: "Trabajo del curso / Kárdex Académico",
    description:
      "Consulte calificaciones, notas parciales y avance académico (Kárdex).",
    route: "/kardex",
    featured: true,
  },
  {
    id: "transcript",
    icon: "fa-solid fa-file-lines",
    title: "Histórico académico (Transcript)",
    description: "Consulte el histórico académico de esta demostración.",
  },
  {
    id: "perfil",
    icon: "fa-solid fa-user",
    title: "Perfil del alumno",
    description: `Colegio: ${studentData.colegio}. Carrera: ${studentData.carrera}. Campus: ${studentData.campus}. Estatus: ${studentData.estatus}.`,
  },
  {
    id: "inscripcion",
    icon: "fa-solid fa-calendar-check",
    title: "Inscripción y horario",
    description: "Revise su inscripción y horario de clases (demostración).",
  },
  {
    id: "cuenta",
    icon: "fa-solid fa-credit-card",
    title: "Cuenta estudiantil / Pagos",
    description: "Consulte saldos y pagos de la cuenta estudiantil (demostración).",
  },
  {
    id: "ayuda",
    icon: "fa-solid fa-hand-holding-dollar",
    title: "Ayuda financiera",
    description: "Revise becas y ayudas financieras (demostración).",
  },
  {
    id: "tramites",
    icon: "fa-solid fa-file-signature",
    title: "Trámites y solicitudes",
    description: "Gestione trámites y solicitudes estudiantiles (demostración).",
  },
];

function preventNavigation(event) {
  event.preventDefault();
}

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [consentOpen, setConsentOpen] = useState(true);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toolModal, setToolModal] = useState(null);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function openTool(id) {
    setToolsOpen(false);
    setToolModal(id);
  }

  return (
    <div className="bd-screen">
      <header className="bd-header">
        <div className="bd-header-left">
          <button
            type="button"
            className="bd-icon-btn"
            aria-label="Menú de Banner"
            title="Menú de Banner"
          >
            <i className="fa-solid fa-bars" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="bd-brand"
            onClick={() => navigate("/usfq/dashboard")}
          >
            <i className="fa-solid fa-house" aria-hidden="true"></i>
            <span>USFQ</span>
          </button>
          <div className="bd-context">
            <span className="bd-context-title">Autoservicio de Banner</span>
            <span className="bd-breadcrumb">Alumno</span>
          </div>
        </div>

        <div className="bd-header-right">
          <div className="bd-dropdown">
            <button
              type="button"
              className="bd-header-btn"
              onClick={() => {
                setToolsOpen((open) => !open);
                setProfileOpen(false);
              }}
            >
              <i className="fa-solid fa-gear" aria-hidden="true"></i>
              <span className="bd-header-btn-label">Herramientas</span>
            </button>
            {toolsOpen ? (
              <div className="bd-dropdown-menu">
                {tools.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    className="bd-dropdown-item"
                    onClick={() => openTool(tool.id)}
                  >
                    <i className={tool.icon} aria-hidden="true"></i>
                    {tool.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <span className="bd-header-btn bd-bell" title="Notificaciones">
            <i className="fa-solid fa-bell" aria-hidden="true"></i>
            <span className="bd-badge">0</span>
          </span>

          <div className="bd-dropdown">
            <button
              type="button"
              className="bd-header-btn"
              onClick={() => {
                setProfileOpen((open) => !open);
                setToolsOpen(false);
              }}
            >
              <i className="fa-solid fa-user" aria-hidden="true"></i>
              <span className="bd-header-btn-label">{studentData.nombre}</span>
            </button>
            {profileOpen ? (
              <div className="bd-dropdown-menu">
                <div className="bd-dropdown-profile-name">
                  {studentData.nombre}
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
        </div>
      </header>

      <main className="bd-main">
        <h1 className="bd-page-title">Tablero de servicios para alumnos</h1>
        <div className="bd-tiles">
          {tiles.map((tile) => (
            <article
              key={tile.id}
              className={`bd-tile${tile.featured ? " bd-tile--featured" : ""}`}
            >
              <i
                className={`${tile.icon} bd-tile-icon`}
                aria-hidden="true"
              ></i>
              <h2 className="bd-tile-title">{tile.title}</h2>
              <p className="bd-tile-desc">{tile.description}</p>
              <button
                type="button"
                className="bd-tile-open"
                onClick={tile.route ? () => navigate(tile.route) : undefined}
              >
                Abrir
              </button>
            </article>
          ))}
        </div>
      </main>

      <footer className="bd-footer">{COPYRIGHT}</footer>

      {consentOpen ? (
        <div className="bd-overlay">
          <div
            className="bd-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bd-consent-title"
          >
            <div className="bd-modal-body">
              <h2 className="bd-modal-title" id="bd-consent-title">
                Mejore su experiencia
              </h2>
              <p className="bd-modal-text">
                Por favor indique si podemos utilizar análisis de terceros y
                cookies no esenciales para mejorar su experiencia y sus
                aplicaciones. Si está de acuerdo, los datos que recopilemos a
                través de estas herramientas pueden ser almacenados y procesados
                en cualquier país en el que Ellucian o sus subencargados tienen
                instalaciones o personal, incluyendo EE. UU. Lea el aviso de
                privacidad de Ellucian para obtener más información sobre las
                cookies y los análisis.{" "}
                <a href="#" className="bd-link" onClick={preventNavigation}>
                  Aviso de privacidad de Ellucian
                </a>
              </p>
            </div>
            <div className="bd-modal-footer">
              <span className="bd-modal-copyright">{COPYRIGHT}</span>
              <div className="bd-modal-actions">
                <button
                  type="button"
                  className="bd-btn-secondary"
                  onClick={() => setConsentOpen(false)}
                >
                  No, gracias
                </button>
                <button
                  type="button"
                  className="bd-btn-primary"
                  onClick={() => setConsentOpen(false)}
                >
                  Acepto
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {toolModal ? (
        <div
          className="bd-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setToolModal(null);
            }
          }}
        >
          <div
            className="bd-modal bd-modal--small"
            role="dialog"
            aria-modal="true"
          >
            <div className="bd-modal-body">
              {toolModal === "idioma" ? (
                <>
                  <h2 className="bd-modal-title">Configuración de idioma</h2>
                  <label className="bd-field-label" htmlFor="bd-language">
                    Idioma
                  </label>
                  <select
                    id="bd-language"
                    className="bd-select"
                    defaultValue="es"
                  >
                    <option value="es">Español</option>
                  </select>
                </>
              ) : null}
              {toolModal === "atajos" ? (
                <>
                  <h2 className="bd-modal-title">Atajos del teclado</h2>
                  <ul className="bd-shortcuts">
                    <li>
                      <kbd>Alt</kbd>+<kbd>1</kbd> inicio
                    </li>
                    <li>
                      <kbd>Esc</kbd> cerrar
                    </li>
                    <li>
                      <kbd>Enter</kbd> abrir
                    </li>
                  </ul>
                </>
              ) : null}
              {toolModal === "acerca" ? (
                <>
                  <h2 className="bd-modal-title">Acerca de</h2>
                  <p className="bd-modal-text">
                    Esta es una demostración de Banner para USFQ y no es
                    software oficial de Ellucian.
                  </p>
                </>
              ) : null}
            </div>
            <div className="bd-modal-footer bd-modal-footer--single">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setToolModal(null)}
              >
                {toolModal === "idioma" ? "Guardar" : "Cerrar"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
