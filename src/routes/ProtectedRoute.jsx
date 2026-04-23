import { Navigate } from "react-router-dom";
import { getToken, getUser } from "@/utils/auth";

export function ProtectedRoute({ children, allowedRoles = [] }) {
  // const token = getToken();
  // const user = getUser();

  // if (!token || !user) {
  //   return <Navigate to="/login" replace />;
  // }

  // if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return children;
}