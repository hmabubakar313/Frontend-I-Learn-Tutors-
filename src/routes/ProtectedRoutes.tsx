import { Navigate, Outlet } from "react-router-dom";
import AppLayout from "@/app-layout/AppLayout";
import type { UserDTO } from "@/app-layout/SidebarListConfig";
import { useAuth } from "@/contexts/AuthhContext";

interface ProtectedRouteProps {
  requiredRole: UserDTO["type"] | null;
}

export default function ProtectedRoutes({ requiredRole }: ProtectedRouteProps) {
  const { isLoading, token, user } = useAuth();

  if (isLoading) {
    return <h1> Loading...</h1>;
  }

  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          redirectTo: window.location.pathname,
        }}
      />
    );
  }

  const role = user.user_type as UserDTO["type"];

  return (
    <AppLayout>
      <RenderProtectedContent requiredRole={requiredRole} userRole={role} />
    </AppLayout>
  );
}

function RenderProtectedContent({
  requiredRole,
  userRole,
}: {
  requiredRole: ProtectedRouteProps["requiredRole"];
  userRole: UserDTO["type"];
}) {
  if (requiredRole === null) {
    return <Outlet />;
  }

  if (requiredRole != userRole) {
    return <Navigate to="/dashboard" />;
  }

  return <Outlet />;
}
