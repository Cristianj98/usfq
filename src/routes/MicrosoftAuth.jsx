import { useNavigate } from "react-router-dom";
import MicrosoftLogo from "../components/MicrosoftLogo";
import { useAuth } from "../context/AuthContext";
import { studentData } from "../data/studentData";

export default function MicrosoftAuth() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const email = session?.email || studentData.correo;

  function handleOtherAccount() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <main className="ms-screen ms-screen--account">
      <div className="ms-band" aria-hidden="true">
        <span className="ms-band-text">REGISTRA TU CUENTA USFQ</span>
      </div>

      <div className="ms-pane">
        <section className="ms-card" aria-labelledby="ms-title">
          <div className="ms-card-logo">
            <MicrosoftLogo />
          </div>
          <h1 className="ms-card-title" id="ms-title">
            Selección de la cuenta
          </h1>

          <button
            type="button"
            className="ms-account"
            onClick={() => navigate("/sharepoint", { replace: true })}
          >
            <span className="ms-account-avatar">{studentData.iniciales}</span>
            <span className="ms-account-info">
              <span className="ms-account-name">{studentData.nombre}</span>
              <span className="ms-account-email">{email}</span>
            </span>
            <i className="fa-solid fa-chevron-right ms-account-chevron" aria-hidden="true"></i>
          </button>

          <button type="button" className="ms-other" onClick={handleOtherAccount}>
            Usar otra cuenta
          </button>

          <footer className="ms-footer">
            <a href="#" onClick={(e) => e.preventDefault()}>
              Términos de uso
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Privacidad y cookies
            </a>
          </footer>
        </section>
      </div>
    </main>
  );
}
