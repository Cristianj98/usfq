import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-negro-escamas fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand text-white">Kárdex Académico</a>
          <div className="d-flex align-items-center">
            <span className="navbar-text text-white">
              <span className="d-none d-sm-inline-block">
                Bienvenido, <b>{session?.nombre}</b>
              </span>
              <span className="navbar-avatar rounded-circle" aria-hidden="true">
                <i className="fas fa-user"></i>
              </span>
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
