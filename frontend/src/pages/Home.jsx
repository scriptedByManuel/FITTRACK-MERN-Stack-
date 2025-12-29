import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Dumbbell } from "lucide-react";
import WorkoutCard from "../components/WorkoutCard";
import useWorkoutStore from "../stores/useWorkoutStore";
import SkeletonWorkoutCard from "../components/SkeletonWorkoutCard";

const Home = () => {
  const { workouts, setWorkouts } = useWorkoutStore();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = window.localStorage.getItem('token')

    const getAllWorkouts = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}workouts`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch workouts");
        }

        setWorkouts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getAllWorkouts();
  }, [setWorkouts, setLoading, setError]);

  return (
    <main className="min-h-screen p-6 md:p-10 max-w-5xl mx-auto">
      <header className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Your Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-lg">
            Track your progress and sets.
          </p>
        </div>

        <Link
          to="/create"
          className="rounded-full px-6 py-2 shadow-lg shadow-primary/20 bg-primary text-primary-foreground flex items-center font-semibold"
        >
          <Plus className="mr-2 h-5 w-5" />
          Add Workout
        </Link>
      </header>

      {/* Skeleton Loader */}
      {loading && (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(( _, index) => (
            <SkeletonWorkoutCard key={index}/>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-xl mb-8">
          {error}
        </div>
      )}

      {/* Workouts */}
      {!loading && !error && workouts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout) => (
            <WorkoutCard key={workout._id} workout={workout} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && workouts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed border-muted/50">
          <Dumbbell className="h-16 w-16 text-muted-foreground/20 mb-4" />
          <h3 className="text-xl font-bold text-muted-foreground">
            No workouts yet
          </h3>
          <p className="text-muted-foreground/60 mb-8 max-w-62.5 text-center">
            Start your fitness journey by adding your first set!
          </p>

          <Link
            to="/create"
            className="rounded-full px-8 py-2 border-2 font-semibold hover:bg-muted transition"
          >
            Add First Workout
          </Link>
        </div>
      )}
    </main>
  );
};

export default Home;
