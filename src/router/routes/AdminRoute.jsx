import { Navigate, useLocation } from "react-router";
import useUserRole from "../../hooks/useUserRole";
import useAuth from "../../hooks/useAuth";

const AdminRoute = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const { role, roleLoading } = useUserRole();
  const location = useLocation();

  if (authLoading || roleLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-error" />
      </div>
    );
  }

  if (user && (role === "admin" || role === "volunteer")) {
    return children;
  }

  return <Navigate to="/" state={{ from: location }} replace />;
};

export default AdminRoute;
