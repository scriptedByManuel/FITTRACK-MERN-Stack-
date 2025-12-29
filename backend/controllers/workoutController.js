const mongoose = require("mongoose");
const Workout = require("../models/Workout");

const workoutController = {
  index: async (req, res) => {
    const user_id = req.user._id;
    const workouts = await Workout.find({ user_id }).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  },

  show: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "No such workout" });
    }

    const workout = await Workout.findById(id);
    if (!workout) {
      return res.status(404).json({ message: "No such workout" });
    }
    res.status(200).json(workout);
  },

  store: async (req, res) => {
    const user_id = req.user._id;
    const { title, reps, load } = req.body;
    const emptyFields = [];
    if (!title) {
      emptyFields.push("Title");
    }
    if (!reps) {
      emptyFields.push("Reps");
    }
    if (!load) {
      emptyFields.push("Load");
    }
    if (emptyFields.length > 0) {
      return res
        .status(400)
        .json({ error: "Please fill in all the fields", emptyFields });
    }
    try {
      const workout = await Workout.create({
        user_id,
        title,
        reps,
        load,
      });
      res.status(200).json(workout);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  update: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "No such work" });
    }

    const { title, reps, load } = req.body;

    const emptyFields = [];
    if (!title) {
      emptyFields.push("Title");
    }
    if (!reps) {
      emptyFields.push("Reps");
    }
    if (!load) {
      emptyFields.push("Load");
    }
    if (emptyFields.length > 0) {
      return res
        .status(400)
        .json({ error: "Please fill in all the fields", emptyFields });
    }

    const workout = await Workout.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!workout) {
      return res.status(404).json({ message: "No such workout" });
    }
    res.status(200).json(workout);
  },

  destroy: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "No such workout" });
    }

    const workout = await Workout.findByIdAndDelete(id);
    if (!workout) {
      return res.status(404).json({ message: "No such workout" });
    }
    res.status(200).json(workout);
  },
};

module.exports = workoutController;
