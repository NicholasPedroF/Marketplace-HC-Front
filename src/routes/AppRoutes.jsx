import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { PublicRoute } from "@/routes/PublicRoute";
import { ROLES } from "@/constants/roles";

// públicas
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { Home } from "@/pages/Home";
<<<<<<< Updated upstream
import { Interface } from "@/pages/shop/Interface";
=======
import { StorePage } from "@/pages/shop/StorePage";
import { Cart } from '@/pages/shop/Cart';
>>>>>>> Stashed changes

// client
import { Cart } from "@/pages/shop/Cart";
import { ClientArea } from "@/pages/ClientArea";

// admin
import { AdminArea } from "@/pages/AdminArea";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/home" replace />} />
        {/* públicas */}
        <Route path="/home" element={<Home />} />
<<<<<<< Updated upstream
        <Route path="/interface" element={<Interface />} />
=======
        <Route path="/loja" element={<StorePage />} />
        <Route path="/carrinho" element={<Cart />} />
>>>>>>> Stashed changes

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

        {/* CLIENT */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
              <div>Orders Page</div>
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

        <Route
          path="/admin/products"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <div>Admin Products</div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <div>Admin Categories</div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <div>Admin Users</div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <div>Admin Orders</div>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/home" replace />} />

      </Routes>
    </BrowserRouter>
  );
}