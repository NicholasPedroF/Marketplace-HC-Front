import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { PublicRoute } from "@/routes/PublicRoute";
import { ROLES } from "@/constants/roles";

import { Login } from "@/pages/public/Login";
import { Register } from "@/pages/public/Register";
import { Home } from "@/pages/public/Home";
import { ForgotPassword } from "@/pages/public/ForgotPassword";
import { ResetPassword } from "@/pages/public/ResetPassword";
import { IdentifyAccount } from "@/pages/public/IdentifyAccount";
import { Cart } from "@/pages/shop/Cart";

import { ClientAccount } from "@/pages/client/ClientAccount";
import { ClientOrders } from "@/pages/client/ClientOrders";
import { ClientProfile } from "@/pages/client/ClientProfile";
import { ClientAddress } from "@/pages/client/ClientAddress";
import { ClientWishlist } from "@/pages/client/ClientWishlist";

import { AdminArea } from "@/pages/admin/AdminArea";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />

        <Route path="/home" element={<Home />} />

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

        <Route path="/auth/identify" element={<IdentifyAccount />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/cart" element={<Cart />} />

        <Route
          path="/client"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientAccount />
            </ProtectedRoute>
          }
        />

        <Route
          path="/client/orders"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/client/profile"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/client/address"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientAddress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/client/wishlist"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <ClientWishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <AdminArea />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}