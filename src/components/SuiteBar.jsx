import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";
import {
  appsModalCategories,
  appsModalData,
  dragonSpaceRail,
} from "../data/dragonSpaceApps";

// Sticky red suite bar shared by the SharePoint-style screens.
export default function SuiteBar({ title, onWaffle }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sp-suitebar">
      <div className="sp-suitebar-left">
        <button
          type="button"
          className="sp-suitebar-icon"
          aria-label="Aplicaciones"
          title="Aplicaciones"
          onClick={onWaffle}
        >
          <i className="fa-solid fa-grip" aria-hidden="true"></i>
        </button>
        <span className="sp-suitebar-title">{title}</span>
      </div>
      <div className="sp-search">
        <i className="fa-solid fa-magnifying-glass sp-search-icon" aria-hidden="true"></i>
        <input
          className="sp-search-input"
          type="search"
          placeholder="Buscar"
          aria-label="Buscar"
        />
      </div>
      <div className="sp-profile">
        <button
          type="button"
          className="sp-profile-btn"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sp-profile-name">{studentData.nombre}</span>
          <span className="sp-avatar">{studentData.iniciales}</span>
        </button>
        {menuOpen ? (
          <div className="sp-profile-menu">
            <button
              type="button"
              className="sp-profile-menu-item"
              onClick={handleLogout}
            >
              Salir
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

// Left icon rail. `onApps` opens the Aplicaciones dialog, everything else is
// visual except the Portal Documental entry, which keeps the flow reachable.
export function SuiteRail({ activeId = "apps", onApps }) {
  const navigate = useNavigate();

  function handleItemClick(item) {
    if (item.id === "apps" && onApps) {
      onApps();
      return;
    }
    if (item.id === "portal-doc") {
      navigate("/dragonspace");
    }
  }

  return (
    <nav className="sp-rail" aria-label="Navegación">
      {dragonSpaceRail.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`sp-rail-item${item.id === activeId ? " sp-rail-item--active" : ""}`}
          aria-current={item.id === activeId ? "page" : undefined}
          onClick={() => handleItemClick(item)}
        >
          <i className={item.icon} aria-hidden="true"></i>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

// Aplicaciones dialog: opened from the waffle and from the "Apps" rail item.
export function AppsModal({ onClose }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState(appsModalCategories[0]);

  const visibleApps = appsModalData.filter((app) => app.categoria === category);

  function handleAppClick(app) {
    if (app.route) {
      onClose();
      navigate(app.route);
    }
  }

  return (
    <div
      className="sp-modal-overlay"
      onClick={onClose}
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
              onClick={onClose}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="sp-modal-body">
          <h3 className="sp-apps-group-title">Fijadas</h3>
          <p className="sp-apps-empty">No hay aplicaciones favoritas</p>

          <div className="sp-apps-tabs" role="tablist" aria-label="Categorías">
            {appsModalCategories.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={name === category}
                className={`sp-apps-tab${name === category ? " sp-apps-tab--active" : ""}`}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="sp-modal-grid">
            {visibleApps.map((app) => (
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
    </div>
  );
}
