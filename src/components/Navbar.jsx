import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [logoFailed, setLogoFailed] = useState(false);

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-negro-escamas fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand text-white">Kárdex Académico</a>
          <div className="d-flex">
            <span className="navbar-text text-white">
              <span className="d-none d-sm-inline-block">
                Bienvenido, <b>{studentData.nombre}</b>
              </span>
              {logoFailed ? (
                <i className="fas fa-user mx-1" aria-hidden="true"></i>
              ) : (
                <img
                  src="/logo.png"
                  className="img-fluid rounded-circle mx-1 user-photo"
                  alt="Foto de usuario"
                  onError={() => setLogoFailed(true)}
                />
              )}
              <button type="button" className="btn btn-sm btn-dark mx-1" onClick={handleLogout}>
                <i className="fas fa-right-from-bracket"></i> Salir
              </button>
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
