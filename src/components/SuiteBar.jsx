import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";

// Student identity card shared by the SharePoint and DragonSpace shells.
export function StudentCard({ actions = false }) {
  const navigate = useNavigate();

  return (
    <section className="sp-card">
      <div className="sp-card-head">
        <h2>Información del Alumno y Carrera</h2>
        <span className="sp-aviso">{studentData.avisoTranscript}</span>
      </div>
      <div className="sp-fields">
        <div>
          <div className="sp-field">
            <span className="sp-field-label">Nombre del Alumno</span>
            <span className="sp-field-value">
              {studentData.nombre} [{studentData.codigo}]
            </span>
          </div>
          <div className="sp-field">
            <span className="sp-field-label">Colegio</span>
            <span className="sp-field-value">{studentData.colegio}</span>
          </div>
          <div className="sp-field">
            <span className="sp-field-label">Carrera</span>
            <span className="sp-field-value">{studentData.carrera}</span>
          </div>
        </div>
        <div>
          <div className="sp-field">
            <span className="sp-field-label">Campus</span>
            <span className="sp-field-value">{studentData.campus}</span>
          </div>
          <div className="sp-field">
            <span className="sp-field-label">Estatus</span>
            <span className="sp-field-value">{studentData.estatus}</span>
          </div>
          <div className="sp-field">
            <span className="sp-field-label">Atributos</span>
            <span className="sp-field-value">
              {studentData.atributos.map((atributo) => (
                <span key={atributo}>
                  {atributo}
                  <br />
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
      {actions ? (
        <div className="sp-card-actions">
          <button
            type="button"
            className="sp-btn-primary"
            onClick={() => navigate("/dragonspace")}
          >
            Ir al Portal Estudiantil
          </button>
          <button
            type="button"
            className="sp-btn-secondary"
            onClick={() => navigate("/kardex")}
          >
            Ver Kárdex
          </button>
        </div>
      ) : null}
    </section>
  );
}

// Sticky red suite bar used by the SharePoint-style screens.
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
