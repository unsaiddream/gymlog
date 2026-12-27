const model = require("../models/workoutModel");

function getAllWorkouts(req, res) {
    const search = req.query.search || "";
    const workouts = model.getAllWorkouts(search);
    return res.status(200).json(workouts);
}

function getWorkoutById(req, res) {
    const workout = model.getWorkoutById(req.params.id);

    if (!workout) {
        return res.status(404).json({
            message: "Workout not found"
        });
    }

    return res.status(200).json(workout);
}

module.exports = {
    getAllWorkouts,
    getWorkoutById
};