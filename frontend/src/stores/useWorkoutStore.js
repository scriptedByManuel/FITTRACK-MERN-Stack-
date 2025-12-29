import { create } from "zustand";

const useWorkoutStore = create(set => ({
    workouts: [],
    setWorkouts: (workouts) => set({ workouts }),
    deleteWorkout: (id) => set(state => ({ workouts: state.workouts.filter((w) => w._id !== id) })),
    removeAllWorkouts: () => set({workouts: []})

}))

export default useWorkoutStore