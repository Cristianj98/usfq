import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const message = login(email, password);
    if (message) {
      setError(message);
      return;
    }
    navigate("/kardex", { replace: true });
  }

  return (
    <main className="login-screen d-flex align-items-center justify-content-center px-3">
      <div className="card shadow-sm" style={{ maxWidth: 460, width: "100%" }}>
        <div className="card-body p-4">
          <h1 className="h4 text-center mb-4">Kárdex Académico USFQ</h1>
          {error ? (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          ) : null}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                Correo institucional
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="password">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                className="form-control"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            <button className="btn btn-dark w-100" type="submit">
              Ingresar
            </button>
          </form>
          <div className="border rounded p-3 mt-4 bg-light">
            <p className="mb-2">
              <strong>Credenciales de prueba</strong>
            </p>
            <p className="mb-1">Email: eimy.manya@estud.usfq.edu.ec</p>
            <p className="mb-0">Password: 123456</p>
          </div>
        </div>
      </div>
    </main>
  );
}
