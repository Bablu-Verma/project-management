import { DashboardSkeleton } from "@/components/skeleton-loaders/dashboard-skeleton";
import useAuth from "@/hooks/api/use-auth";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthRoute, isHomeRoute } from "./common/routePaths";

const AuthRoute = () => {
  const location = useLocation();
  const { data: authData, isLoading } = useAuth();
  const user = authData?.user;

  const _isAuthRoute = isAuthRoute(location.pathname);
  const _isHomeRoute = isHomeRoute(location.pathname);

  if (isLoading && !_isAuthRoute && !_isHomeRoute) return <DashboardSkeleton />;

  if (!user) return <Outlet />;

  if (_isAuthRoute) {
    return <Navigate to={`/workspace/${user.currentWorkspace?._id}`} replace />;
  }

  return <Outlet />;
};

export default AuthRoute;
