import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../pages/Home";
import WorkoutForm from "../pages/WorkoutForm";
import AuthForm from "../pages/AuthForm";
import ProtectedRoute from "../components/ProtectRoute";
import PublicRoute from "../components/PublicRoute";

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <AuthForm />,
      },
      {
        path: "/signup",
        element: <AuthForm />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          { index: true, element: <Home /> },
          { path: "create", element: <WorkoutForm /> },
          { path: "edit/:id", element: <WorkoutForm /> },
        ],
      },
    ],
  },
]);

export default router;
