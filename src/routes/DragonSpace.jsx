import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SuiteBar, { StudentCard } from "../components/SuiteBar";
import { appsModalData, dragonSpaceRail } from "../data/dragonSpaceApps";

const notices = [
  {
    id: "bienvenida",
    title: "Bienvenido a DragonSpace",
    text: "Espacio de demostración con accesos académicos de la USFQ. El contenido mostrado es de ejemplo y no representa un anuncio oficial.",
  },
  {
    id: "servicios",
    title: "Servicios estudiantiles",
    text: "Encuentre aquí accesos rápidos a servicios de la universidad en esta demostración. No se muestran plazos ni fechas oficiales.",
  },
];

export default function DragonSpace() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  // Only the Banner card navigates; the rest stay on this screen.
  function handleAppClick(app) {
    if (app.route) {
      setModalOpen(false);
      navigate(app.route);
    }
  }

  return (
    <div className="sp-screen">
      <SuiteBar title="DragonSpace" onWaffle={() => setModalOpen(true)} />

      <div className="sp-body">
        <nav className="sp-rail" aria-label="Navegación">
          {dragonSpaceRail.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sp-rail-item${item.id === "apps" ? " sp-rail-item--active" : ""}`}
              aria-current={item.id === "apps" ? "page" : undefined}
              onClick={item.id === "apps" ? () => setModalOpen(true) : undefined}
            >
              <i className={item.icon} aria-hidden="true"></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <main className="sp-main">
          <div className="sp-subhead">
            <h1>DragonSpace - Inicio</h1>
            <span className="sp-subhead-label">
              estudusfqedu.sharepoint.com/sites/DragonSpace
            </span>
          </div>

          <StudentCard />

          <div className="sp-quick-grid">
            <div className="sp-quick-card">
              <h3>Student Self Service USFQ</h3>
              <p>
                Portal Estudiantil con el tablero de servicios académicos de la
                demostración.
              </p>
              <button
                type="button"
                className="sp-btn-primary"
                onClick={() => navigate("/usfq/dashboard")}
              >
                Ir al Portal Estudiantil
              </button>
            </div>
            <div className="sp-quick-card">
              <h3>Kárdex Académico</h3>
              <p>Consulte sus calificaciones y avance académico en el kárdex.</p>
              <button
                type="button"
                className="sp-btn-secondary"
                onClick={() => navigate("/kardex")}
              >
                Ver Kárdex
              </button>
            </div>
            {notices.map((notice) => (
              <div key={notice.id} className="sp-quick-card sp-quick-card--notice">
                <h3>{notice.title}</h3>
                <p>{notice.text}</p>
              </div>
            ))}
          </div>
        </main>
      </div>

      {modalOpen ? (
        <div
          className="sp-modal-overlay"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            className="sp-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sp-apps-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sp-modal-header">
              <h2 id="sp-apps-title">Aplicaciones</h2>
              <div className="sp-modal-header-actions">
                <button
                  type="button"
                  className="sp-modal-icon-btn"
                  aria-label="Abrir en ventana"
                  title="Abrir en ventana"
                >
                  <i className="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
                <button
                  type="button"
                  className="sp-modal-icon-btn"
                  aria-label="Cerrar"
                  title="Cerrar"
                  onClick={() => setModalOpen(false)}
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <div className="sp-modal-grid">
              {appsModalData.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="sp-app-card"
                  onClick={() => handleAppClick(app)}
                >
                  <span className="sp-app-top">
                    <span
                      className="sp-app-logo"
                      style={{ backgroundColor: app.color }}
                    >
                      {app.logoText}
                    </span>
                    <span className="sp-app-name">{app.nombre}</span>
                    <i
                      className={`fa-solid fa-thumbtack sp-app-pin${app.pinned ? "" : " sp-app-pin--off"}`}
                      aria-hidden="true"
                    ></i>
                  </span>
                  <span className="sp-app-desc">{app.descripcion}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
