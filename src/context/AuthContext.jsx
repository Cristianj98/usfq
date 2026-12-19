import { createContext, useContext, useMemo, useState } from "react";

const SESSION_KEY = "usfq_session";
const ACCESS_EMAIL = "mjbarona@estud.usfq.edu.ec";
const ACCESS_PASSWORD = "SoCheLi090306majito%";
const STUDENT_NAME = "María José Barona Marcial";
const STUDENT_CODE = "00336816";
const AuthContext = createContext(null);

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!parsed?.email) {
      return null;
    }
    return {
      ...parsed,
      nombre: STUDENT_NAME,
      codigo: STUDENT_CODE,
    };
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
        const emailMatches = normalized.toLowerCase() === ACCESS_EMAIL;
        const passwordMatches = password === ACCESS_PASSWORD;
        if (!emailMatches || !passwordMatches) {
          return "Correo o contraseña incorrectos.";
        }
        const next = {
          email: ACCESS_EMAIL,
          nombre: STUDENT_NAME,
          codigo: STUDENT_CODE,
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
