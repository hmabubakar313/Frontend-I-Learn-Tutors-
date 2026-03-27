import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function PublicRoutes() {
  const { token, user } = useAuth();

  if (token && user) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}
