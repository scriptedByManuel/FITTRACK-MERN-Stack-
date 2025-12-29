import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Dumbbell, Home, LogOut, PlusCircle } from "lucide-react";
import useAuth from "../hooks/useAuth";
import useUserStore from "../stores/useUserStore";

const NavBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUserStore();
  const navItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/create", label: "New Set", icon: PlusCircle },
  ];

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login')
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-b-gray-200 bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Dumbbell className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-black text-xl tracking-tighter">FITTRACK</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center rounded-full px-4 py-2 font-bold text-sm tracking-tight transition
                  ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
              >
                <Icon className="mr-2 h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          {user?.name && (
            <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5">
              <span className="text-sm font-bold tracking-tight text-primary">
                {user.name}
              </span>
            </div>
          )}

          <div className="w-px h-6 bg-border mx-2" />

          <button
            onClick={handleLogout}
            className="rounded-full p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition"
          >
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Sign Out</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/post"
            className="rounded-full p-2 hover:bg-muted transition"
          >
            <PlusCircle className="h-5 w-5" />
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-full p-2 hover:bg-destructive/10 hover:text-destructive transition"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
