import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MicrosoftLogo from "../components/MicrosoftLogo";

// The demo mailbox owned by AuthContext.login(). Duplicated here because the
// context does not export it and the email step must validate before signing in.
const DEMO_EMAIL = "mjbarona@estud.usfq.edu.ec";

const EMAIL_ERROR =
  "No se encontró una cuenta de Microsoft con ese nombre. Escriba un nombre de usuario o dirección de correo electrónico diferente.";

const PASSWORD_ERROR =
  "Su cuenta o contraseña es incorrecta. Si ha olvidado su contraseña, puede restablecerla ahora.";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleEmailSubmit(event) {
    event.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (normalized !== DEMO_EMAIL) {
      setError(EMAIL_ERROR);
      return;
    }
    setEmail(DEMO_EMAIL);
    setPassword("");
    setError("");
    setStep("password");
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();
    const message = login(email, password);
    if (message) {
      setError(PASSWORD_ERROR);
      return;
    }
    navigate("/auth/microsoft", { replace: true });
  }

  function goBack() {
    setStep("email");
    setPassword("");
    setError("");
  }

  return (
    <main className="ms-screen">
      <div className="ms-banner" aria-hidden="true">
        <span className="ms-banner-mark">USFQ</span>
        <span className="ms-banner-tag">REGISTRA TU CUENTA USFQ</span>
      </div>

      <div className="ms-pane">
        <section className="ms-card" aria-labelledby="ms-title">
          <div className="ms-card-logo">
            <MicrosoftLogo />
          </div>

          {step === "email" ? (
            <form onSubmit={handleEmailSubmit} noValidate>
              <h1 className="ms-card-title" id="ms-title">
                Iniciar sesión en la cuenta
              </h1>
              <input
                className="ms-input"
                type="text"
                autoComplete="username"
                placeholder="Correo electrónico, teléfono o Skype"
                aria-label="Correo electrónico, teléfono o Skype"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
                autoFocus
              />
              {error ? (
                <p className="ms-error" role="alert">
                  {error}
                </p>
              ) : null}
              <p className="ms-link-row">
                <a className="ms-link" href="#" onClick={(e) => e.preventDefault()}>
                  ¿No tienes una cuenta? ¡Crea una!
                </a>
              </p>
              <button className="ms-primary" type="submit">
                Siguiente
              </button>
            </form>
          ) : (
            <form onSubmit={handlePasswordSubmit} noValidate>
              <div className="ms-identity">
                <button
                  type="button"
                  className="ms-identity-back"
                  aria-label="Volver"
                  onClick={goBack}
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                </button>
                <span className="ms-identity-email">{email}</span>
              </div>
              <h1 className="ms-card-title" id="ms-title">
                Escribir contraseña
              </h1>
              <input
                className="ms-input"
                type="password"
                autoComplete="current-password"
                placeholder="Contraseña"
                aria-label="Contraseña"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                autoFocus
              />
              {error ? (
                <p className="ms-error" role="alert">
                  {error}
                </p>
              ) : null}
              <p className="ms-link-row">
                <a className="ms-link" href="#" onClick={(e) => e.preventDefault()}>
                  ¿No puedes acceder a tu cuenta?
                </a>
              </p>
              <p className="ms-link-row">
                <a className="ms-link" href="#" onClick={(e) => e.preventDefault()}>
                  Inicio de sesión con otro método
                </a>
              </p>
              <button className="ms-primary" type="submit">
                Iniciar sesión
              </button>
            </form>
          )}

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
