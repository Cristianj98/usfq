import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./routes/Login";
import Kardex from "./routes/Kardex";
import MicrosoftAuth from "./routes/MicrosoftAuth";
import SharePoint from "./routes/SharePoint";
import DragonSpace from "./routes/DragonSpace";
import Dashboard from "./routes/Dashboard";
import Calificaciones from "./routes/Calificaciones";
import ProgresoCarrera from "./routes/ProgresoCarrera";

function GuestOnly({ children }) {
  const { session } = useAuth();
  if (session) {
    return <Navigate to="/sharepoint" replace />;
  }
  return children;
}

function RequireAuth({ children }) {
  const { session } = useAuth();
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <GuestOnly>
            <Navigate to="/login" replace />
          </GuestOnly>
        }
      />
      <Route
        path="/login"
        element={
          <GuestOnly>
            <Login />
          </GuestOnly>
        }
      />
      <Route
        path="/auth/microsoft"
        element={
          <RequireAuth>
            <MicrosoftAuth />
          </RequireAuth>
        }
      />
      <Route
        path="/sharepoint"
        element={
          <RequireAuth>
            <SharePoint />
          </RequireAuth>
        }
      />
      <Route
        path="/dragonspace"
        element={
          <RequireAuth>
            <DragonSpace />
          </RequireAuth>
        }
      />
      <Route
        path="/usfq/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/kardex"
        element={
          <RequireAuth>
            <Kardex />
          </RequireAuth>
        }
      />
      <Route
        path="/calificaciones"
        element={
          <RequireAuth>
            <Calificaciones />
          </RequireAuth>
        }
      />
      <Route
        path="/progreso-carrera"
        element={
          <RequireAuth>
            <ProgresoCarrera />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
