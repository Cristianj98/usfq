import { createContext, useContext, useMemo, useState } from "react";

const SESSION_KEY = "usfq_session";
const AuthContext = createContext(null);

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const value = useMemo(
    () => ({
      session,
      login(email, password) {
        const normalized = email.trim();
        if (!normalized.toLowerCase().endsWith("@estud.usfq.edu.ec")) {
          return "El correo debe terminar en @estud.usfq.edu.ec.";
        }
        if (password.length < 6) {
          return "La contraseña debe tener al menos 6 caracteres.";
        }
        const next = {
          email: normalized,
          nombre: "Eimy Saraleth Manya Urquizo",
          codigo: "00336816",
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(next));
        setSession(next);
        return null;
      },
      logout() {
        localStorage.removeItem(SESSION_KEY);
        setSession(null);
      },
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
