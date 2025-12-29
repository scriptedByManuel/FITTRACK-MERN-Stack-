import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const user = window.localStorage.getItem("user");

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
