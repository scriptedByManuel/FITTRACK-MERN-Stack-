import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Edit2, Hash, Weight, Trash2 } from "lucide-react";
import { toast } from "sonner";
import useWorkoutStore from "../stores/useWorkoutStore";

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const WorkoutCard = ({ workout }) => {
  const token = window.localStorage.getItem("token");
  const { deleteWorkout } = useWorkoutStore();

  const handleDelete = async () => {
    if (!confirm("Delete this workout?")) return;

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}workouts/${workout._id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.ok) {
      deleteWorkout(workout._id);
      toast.success("Workout deleted successfully");
    } else {
      toast.error("Failed to delete workout.");
    }
  };

  return (
    <div className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 group rounded-xl bg-card">
      <div className="h-2 bg-primary w-full" />

      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
          {workout.title}
        </h3>

        <div className="flex items-center gap-2">
          <Link
            to={`/edit/${workout._id}`}
            className="rounded-full p-2 hover:bg-primary/10 transition"
          >
            <Edit2 className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
          </Link>

          <button
            onClick={handleDelete}
            className="rounded-full cursor-pointer p-2 hover:bg-destructive/10 hover:text-red-500 transition"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </button>
        </div>
      </div>

      <div className="px-6 pb-6 space-y-4">
        <div className="flex items-center gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
              Load
            </span>
            <div className="flex items-center gap-1.5">
              <Weight className="h-4 w-4 text-primary" />
              <span className="text-lg font-black">{workout.load || 0} kg</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
              Reps
            </span>
            <div className="flex items-center gap-1.5">
              <Hash className="h-4 w-4 text-primary" />
              <span className="text-lg font-black">{workout.reps}</span>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-medium">
            {formatDate(workout.createdAt)}
          </span>
          <Dumbbell className="h-4 w-4 text-muted-foreground/30" />
        </div>
      </div>
    </div>
  );
};

export default WorkoutCard;
