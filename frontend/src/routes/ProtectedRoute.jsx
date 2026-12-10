// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { PATHS } from "./paths";

function ProtectedRoute() {
  const isLoggedIn = false; // temporary: later this comes from AuthContext

  return isLoggedIn ? <Outlet /> : <Navigate to={PATHS.login} replace />;
}

export default ProtectedRoute;
