import { Navigate } from "react-router-dom";
import { getUser } from "./auth-storage";
import { UserRole } from "./auth-types";
import { ReactNode } from "react";

type RequireRoleProps = {
  roles: UserRole[];
  children: ReactNode;
};

export const RequireRole = ({ roles, children }: RequireRoleProps) => {
  const user = getUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!roles.includes(user.role)) {
    return <Navigate to="/appointments" replace />;
  }
  return <>{children}</>;
};
