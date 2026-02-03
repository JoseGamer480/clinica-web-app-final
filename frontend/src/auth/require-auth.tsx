import { Navigate, Outlet } from "react-router-dom";
import { getUser } from "./auth-storage";

export const RequireAuth = () => {
  const user = getUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};
