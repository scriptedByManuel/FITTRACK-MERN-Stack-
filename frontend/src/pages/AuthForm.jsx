import React from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import useAuth from "../hooks/useAuth";

const AuthForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = location.pathname === "/signup";

  const { register, handleSubmit, reset } = useForm();
  const { error, isLoading, signup, login } = useAuth();


  const onSubmit = async (formData) => {
    if (isSignup) {
      const { name, email, password } = formData;
      await signup(name, email, password);
      toast.success("Account created successfully");
    } else {
      const { email, password } = formData;
      await login(email, password);
      toast.success("Logged in successfully");
    }
    reset();
    navigate('/')
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border bg-card shadow-xl">
        {/* Header */}
        <div className="border-b px-6 py-5">
          <h1 className="text-2xl font-bold">
            {isSignup ? "Sign up" : "Login"}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            {isSignup
              ? "Create your workout account"
              : " Enter your credentials to access your workout dashboard"}
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            {isSignup ? (
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Name
                </label>
                <input
                  {...register("name", { required: true })}
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  className="h-11 w-full rounded-xl border px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            ) : null}
            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-muted-foreground"
              >
                Email
              </label>
              <input
                {...register("email", { required: true })}
                id="email"
                type="email"
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-muted-foreground"
              >
                Password
              </label>
              <input
                {...register("password", { required: true })}
                id="password"
                type="password"
                className="h-11 w-full rounded-xl border px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-500 font-medium">{error}</p>
            )}

            {/* Button */}
            {isSignup ? (
              <button
                type="submit"
                disabled={isLoading}
                className="h-11 w-full rounded-xl bg-primary text-primary-foreground font-semibold transition active:scale-[0.98] disabled:opacity-60"
              >
                {isLoading ? "Creating account..." : "Sign up"}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="h-11 w-full rounded-xl bg-primary text-primary-foreground font-semibold transition active:scale-[0.98] disabled:opacity-60"
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>
            )}
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              className="font-medium underline underline-offset-4 hover:text-primary"
            >
              {isSignup ? "Login" : "Sign up"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
