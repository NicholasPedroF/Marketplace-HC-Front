import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { PublicRoute } from "@/routes/PublicRoute"; // 👈 novo import
import { ROLES } from "@/constants/roles";

// páginas
import { Home } from "@/pages/Home";
import { ClientArea } from "@/pages/ClientArea";
import { AdminArea } from "@/pages/AdminArea";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* redirect raiz */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* públicas */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* home */}
        <Route path="/home" element={<Home />} />

        {/* CLIENT */}
        <Route
          path="/client"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientArea />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <AdminArea />
            </ProtectedRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}