import { useUser } from "@clerk/clerk-react";
import { Navigate, Outlet } from "react-router-dom";
import AppLayout from "@/app-layout/AppLayout";
import type { UserDTO } from "@/app-layout/SidebarListConfig";

interface ProtectedRouteProps {
  requiredRole: UserDTO["type"] | null;
}

export default function ProtectedRoutes({ requiredRole }: ProtectedRouteProps) {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return <h1> Loading...</h1>;
  }

  if (!user) {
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

  const role = user?.publicMetadata?.role as UserDTO["type"];

  console.log("role", role);
  console.log("requiredRole", requiredRole);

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
