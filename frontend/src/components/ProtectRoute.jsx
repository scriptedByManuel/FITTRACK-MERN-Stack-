import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const user = window.localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
