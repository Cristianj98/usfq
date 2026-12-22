import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";

const COPYRIGHT =
  "© 2013-2025 Ellucian Company L.P. y sus afiliados. Todos los derechos reservados.";
const EVALUATION_URL = "https://prodselfservice.usfq.edu.ec/ssomanager/c/SSB";

const academicServices = [
  {
    id: "evaluaciones",
    titulo: "Evaluaciones",
    items: [
      { id: "eval-docente", label: "Evaluación Docente", accion: "evaluacion" },
    ],
  },
  {
    id: "registro",
    titulo: "Registro de Materias",
    items: [
      {
        id: "guia",
        label: "Guía",
        href: "https://www4.usfq.edu.ec/mysite/registro/registro.html",
      },
      {
        id: "registrar",
        label: "Registrar Materias",
        href: "https://prodregistration.usfq.edu.ec/StudentRegistrationSsb",
      },
      {
        id: "horario",
        label: "Ver Horario de Clases",
        href: "https://reportesbanner.usfq.edu.ec/",
      },
      { id: "calificaciones", label: "Ver Calificaciones", accion: "calificaciones" },
      {
        id: "progreso",
        label: "Progreso en 1ra y 2da Carrera",
        accion: "progreso",
      },
      { id: "kardex", label: "Kárdex Académico", accion: "kardex" },
      { id: "estado-cuenta", label: "Estado de Cuenta" },
    ],
  },
];

const requestServices = [
  {
    id: "graduacion",
    titulo: "Proceso de Graduación",
    items: [
      {
        id: "instructivo",
        label: "Instructivo – Primer Semestre 2026/2027",
        href: "https://estudusfqedu.sharepoint.com/sites/oficina-registro/SitePages/CollabHome.aspx",
      },
      {
        id: "solicitud",
        label: "Solicitud de Graduación",
        href: "https://reportesbanner.usfq.edu.ec/graduationa/id=1B02D016-0EA0-4538-8C2B-2B0971C39368",
      },
      {
        id: "perfil-alumni",
        label: "Perfil Alumni",
        href: "https://formulario-alumni.usfq.edu.ec/login",
      },
      {
        id: "checks",
        label: "Revisar Checks Graduación",
        href: "https://reportesbanner.usfq.edu.ec/graduationb/datablock=1813&runbar=true",
      },
    ],
  },
];

const shortcuts = [
  { tecla: "Alt+M", desc: "Menú de Banner" },
  { tecla: "Alt+N", desc: "Notificaciones" },
  { tecla: "Alt+P", desc: "Perfil" },
  { tecla: "Alt+L", desc: "Herramientas" },
];

const CONSENT_KEY = "usfq_banner_consent_seen";

function ServiceLink({ item, onAction }) {
  if (item.accion) {
    return (
      <button
        type="button"
        className="bd-service-link bd-service-link--button"
        onClick={() => onAction(item)}
      >
        {item.label}
      </button>
    );
  }
  if (item.href) {
    return (
      <a
        className="bd-service-link"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {item.label}
      </a>
    );
  }
  // Relative links from the capture would resolve inside the SPA, so they stay
  // visual instead of navigating to a broken route.
  return (
    <button type="button" className="bd-service-link bd-service-link--button">
      {item.label}
    </button>
  );
}

function Modal({ title, children, footer, onClose, small = false }) {
  return (
    <div
      className="bd-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`bd-modal${small ? " bd-modal--small" : ""}`}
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

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [toolModal, setToolModal] = useState(null);
  const [evaluationOpen, setEvaluationOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(
    () => typeof sessionStorage !== "undefined"
      ? sessionStorage.getItem(CONSENT_KEY) !== "1"
      : true,
  );

  function dismissConsent() {
    try {
      sessionStorage.setItem(CONSENT_KEY, "1");
    } catch {
      /* storage unavailable: the modal simply reopens next load */
    }
    setConsentOpen(false);
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function openTool(id) {
    setToolsOpen(false);
    setUserOpen(false);
    setToolModal(id);
  }

  function handleAction(item) {
    if (item.accion === "kardex") {
      navigate("/kardex");
      return;
    }
    if (item.accion === "calificaciones") {
      navigate("/calificaciones");
      return;
    }
    if (item.accion === "progreso") {
      navigate("/progreso-carrera");
      return;
    }
    if (item.accion === "evaluacion") {
      setEvaluationOpen(true);
    }
  }

  function closeMenus() {
    setMenuOpen(false);
    setToolsOpen(false);
    setUserOpen(false);
  }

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
              <button type="button" className="bd-dropdown-item" onClick={() => setMenuOpen(false)}>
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
                  onClick={() => openTool("idioma")}
                >
                  Configuración de idioma
                </button>
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={() => openTool("acerca")}
                >
                  Acerca de
                </button>
                <button
                  type="button"
                  className="bd-dropdown-item"
                  onClick={() => openTool("atajos")}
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

          <span className="bd-username">{studentData.nombre}</span>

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

      <main className="bd-main">
        <h1 className="bd-page-title">Servicios para Estudiantes</h1>

        <div className="bd-greeting">
          <span className="bd-photo" aria-hidden="true">
            <i className="fa-solid fa-user"></i>
          </span>
          <p>
            Hola {studentData.nombre},
            <br />
          </p>
        </div>

        <div className="bd-services">
          <section className="bd-service-col">
            <h2 className="bd-service-col-title">Servicios Académicos</h2>
            {academicServices.map((group) => (
              <div key={group.id} className="bd-service-group">
                <h3>{group.titulo}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <ServiceLink item={item} onAction={handleAction} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="bd-service-col">
            <h2 className="bd-service-col-title">Solicitudes</h2>
            {requestServices.map((group) => (
              <div key={group.id} className="bd-service-group">
                <h3>{group.titulo}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <ServiceLink item={item} onAction={handleAction} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </main>

      <footer className="bd-footer">
        © <span>2013-2025 Ellucian Company L.P. y sus afiliados.</span>{" "}
        <span>Todos los derechos reservados.</span>
      </footer>

      {consentOpen ? (
        <Modal
          title="Mejore su experiencia"
          onClose={dismissConsent}
          footer={
            <>
              <span className="bd-modal-copyright">{COPYRIGHT}</span>
              <div className="bd-modal-actions">
                <button
                  type="button"
                  className="bd-btn-secondary"
                  onClick={dismissConsent}
                >
                  No, gracias
                </button>
                <button
                  type="button"
                  className="bd-btn-primary"
                  onClick={dismissConsent}
                >
                  Acepto
                </button>
              </div>
            </>
          }
        >
          <p>
            Por favor indique si podemos utilizar análisis de terceros y cookies
            no esenciales para mejorar su experiencia y sus aplicaciones.
            <br />
            <br />
            Si está de acuerdo, los datos que recopilemos a través de estas
            herramientas pueden ser almacenados y procesados en cualquier país
            en el que Ellucian o sus subencargados tienen instalaciones o
            personal, incluyendo EE. UU.
            <br />
            <br />
            Lea el aviso de privacidad de Ellucian para obtener más información
            sobre las cookies y los análisis.{" "}
            <a
              className="bd-link"
              href="https://www.ellucian.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Aviso de privacidad de Ellucian
            </a>
          </p>
        </Modal>
      ) : null}

      {toolModal === "idioma" ? (
        <Modal
          title="Configuración de idioma"
          small
          onClose={() => setToolModal(null)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setToolModal(null)}
              >
                Guardar
              </button>
            </div>
          }
        >
          <label className="bd-field-label" htmlFor="bd-language">
            Idioma
          </label>
          <select id="bd-language" className="bd-select" defaultValue="es">
            <option value="es">Español</option>
          </select>
        </Modal>
      ) : null}

      {toolModal === "atajos" ? (
        <Modal
          title="Atajos del teclado"
          small
          onClose={() => setToolModal(null)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setToolModal(null)}
              >
                Cerrar
              </button>
            </div>
          }
        >
          <ul className="bd-shortcuts">
            {shortcuts.map((shortcut) => (
              <li key={shortcut.tecla}>
                <kbd>{shortcut.tecla}</kbd> {shortcut.desc}
              </li>
            ))}
          </ul>
        </Modal>
      ) : null}

      {toolModal === "acerca" ? (
        <Modal
          title="Acerca de"
          small
          onClose={() => setToolModal(null)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-primary"
                onClick={() => setToolModal(null)}
              >
                Cerrar
              </button>
            </div>
          }
        >
          <p>
            Autoservicio de Banner Student Self Service de la USFQ. Esta es una
            demostración académica: los datos mostrados son de ejemplo y no
            reemplazan el sistema oficial de Ellucian.
          </p>
        </Modal>
      ) : null}

      {evaluationOpen ? (
        <Modal
          title="Evaluación Docente"
          onClose={() => setEvaluationOpen(false)}
          footer={
            <div className="bd-modal-actions bd-modal-actions--end">
              <button
                type="button"
                className="bd-btn-secondary"
                onClick={() => setEvaluationOpen(false)}
              >
                Cancelar
              </button>
              <a
                className="bd-btn-primary"
                href={EVALUATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEvaluationOpen(false)}
              >
                Continuar
              </a>
            </div>
          }
        >
          <p>
            <strong>Instrucciones:</strong>
          </p>
          <p>
            Por favor, responde cada pregunta de manera honesta y objetiva, en
            función de tu experiencia durante el semestre. Toda la información
            será tratada de manera anónima y confidencial, y se utilizará
            únicamente para mejorar la calidad de la docencia.
          </p>
          <p>
            <strong>
              Recuerda siempre emplear un lenguaje apropiado y respetuoso en tus
              comentarios sobre el profesor.
            </strong>
          </p>
        </Modal>
      ) : null}
    </div>
  );
}
