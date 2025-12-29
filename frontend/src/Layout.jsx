import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import NavBar from "./components/NavBar";
import useUserStore from "./stores/useUserStore";

const Layout = () => {
  const { setUser } = useUserStore();

  useEffect(() => {
    const user = JSON.parse(window.localStorage.getItem("user"));
    if (user) {
      setUser(user);
    }
  }, [setUser]);

  return (
    <div>
      <Toaster richColors position="top-center" />
      <NavBar />
      <Outlet />
    </div>
  );
};

export default Layout;
