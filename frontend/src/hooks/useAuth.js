import { useState } from "react";
import useUserStore from "../stores/useUserStore";
import useWorkoutStore from "../stores/useWorkoutStore";

const useAuth = () => {
  const { setUser, removeUser } = useUserStore();
  const { removeAllWorkouts } = useWorkoutStore();

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const signup = async (name, email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}user/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data?.error || "Signup failed");
        return;
      }

      window.localStorage.setItem("token", data.token);
      window.localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
    } catch {
      setError("Could not connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}user/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data?.error || "Login failed");
        return;
      }

      window.localStorage.setItem("token", data.token);
      window.localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
    } catch {
      setError("Could not connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    removeUser();
    removeAllWorkouts();
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
  };

  return { error, isLoading, signup, login, logout };
};

export default useAuth;
