import { Navigate, Outlet } from "react-router-dom";
import AppLayout from "@/app-layout/AppLayout";
import type { UserDTO } from "@/app-layout/SidebarListConfig";
import { useAuth } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  requiredRole: UserDTO["type"] | null;
}

export default function ProtectedRoutes({ requiredRole }: ProtectedRouteProps) {
  const { user } = useAuth();

  //   Disable for development
  //   if (!user) {
  //     return (
  //       <Navigate
  //         to="/login"
  //         replace
  //         state={{
  //           redirectTo: window.location.pathname,
  //         }}
  //       />
  //     );
  //   }

  return (
    <AppLayout>
      <RenderProtectedContent
        requiredRole={requiredRole}
        userRole={user?.role}
      />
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
