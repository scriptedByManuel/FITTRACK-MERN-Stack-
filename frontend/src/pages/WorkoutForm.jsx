import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Dumbbell, Weight, Hash, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const WorkoutForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();
  const token = window.localStorage.getItem("token");

  useEffect(() => {
    if (id) {
      const getSingleWorkout = async () => {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}workouts/${id}`,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();
        if (response.ok) {
          reset({
            title: data.title,
            reps: data.reps,
            load: data.load,
          });
        }
      };
      getSingleWorkout();
    }
  }, [id, reset, token]);

  const onSubmit = async (formData) => {
    try {
      const response = await fetch(
        id
          ? `${import.meta.env.VITE_BACKEND_URL}workouts/${id}`
          : `${import.meta.env.VITE_BACKEND_URL}workouts`,
        {
          method: id ? "PATCH" : "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      if (!id) {
        reset();
      }
      if (id) {
        navigate("/");
      }
      toast.success(id ? "Workout updated" : "Workout created");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <main className="min-h-screen p-6 flex items-center justify-center">
      <div className="w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Back Button */}
        <Link to="/">
          <button className="mb-6 rounded-full group flex items-center px-4 py-2 hover:bg-muted transition">
            <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Dashboard
          </button>
        </Link>

        <div className="border-none shadow-2xl overflow-hidden rounded-3xl bg-card">
          <div className="h-2 bg-primary w-full" />

          {/* Header */}
          <div className="space-y-1 pb-8 px-6 pt-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Dumbbell className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-black tracking-tight">
                {id ? "Edit" : "Post"} Workout
              </h2>
            </div>
            <p className="text-lg text-muted-foreground">
              Log your latest set and track your performance.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-6 px-6">
              <div className="grid gap-2.5">
                <label
                  htmlFor="title"
                  className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1"
                >
                  Exercise Name
                </label>
                <input
                  {...register("title", {
                    required: "Exercise name is required",
                    minLength: {
                      value: 6,
                      message: "Must be at least 6 characters",
                    },
                    validate: (value) =>
                      value.trim().length >= 6 ||
                      "Cannot be empty or spaces only",
                  })}
                  placeholder="e.g. Bench Press"
                  className="rounded-xl border-2 h-12 text-lg px-4"
                />

                {errors.title && (
                  <p className="text-sm text-red-500 font-medium text-destructive">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="grid gap-2.5">
                  <label
                    htmlFor="load"
                    className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1"
                  >
                    Load (kg)
                  </label>
                  <div className="relative">
                    <Weight className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input
                      type="number"
                      step="0.1"
                      {...register("load", {
                        required: "Load is required",
                        valueAsNumber: true,
                        min: {
                          value: 0,
                          message: "Load cannot be negative",
                        },
                        validate: (value) =>
                          value >= 0 || "Negative values are not allowed",
                      })}
                      placeholder="0 (bodyweight)"
                      onKeyDown={(e) => {
                        if (e.key === "-") e.preventDefault();
                      }}
                      className="pl-12 w-full rounded-xl border-2 h-12 text-lg"
                    />
                  </div>
                  {errors.load && (
                    <p className="text-sm text-red-500 font-medium text-destructive">
                      {errors.load.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-2.5">
                  <label
                    htmlFor="reps"
                    className="text-sm font-bold uppercase tracking-wider text-muted-foreground ml-1"
                  >
                    Reps
                  </label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input
                      type="number"
                      {...register("reps", {
                        required: "Reps are required",
                        valueAsNumber: true,
                        min: {
                          value: 1,
                          message: "Reps must be at least 1",
                        },
                        validate: (value) =>
                          Number.isInteger(value) ||
                          "Reps must be a whole number",
                      })}
                      className="pl-12 w-full rounded-xl border-2 h-12 text-lg"
                    />
                  </div>
                  {errors.reps && (
                    <p className="text-sm text-red-500 font-medium text-destructive">
                      {errors.reps.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 pb-8 px-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] bg-primary text-primary-foreground flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Saving Workout...
                  </>
                ) : id ? (
                  "Update Workout"
                ) : (
                  "Post Workout"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default WorkoutForm;
