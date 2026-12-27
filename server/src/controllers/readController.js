import * as model from '../models/workoutModel.js'

export function getAllWorkouts(req, res) {
    const { search = "" } = req.query;
    if (typeof search !== "string") {
        return res.status(400).json({ message: "Provide a single search string" });
    }
    const workouts = model.getAllWorkouts(search);
    return res.status(200).json(workouts);
}

export function getWorkoutById(req, res) {
    const workout = model.getWorkoutById(req.workoutId);

    if (!workout) {
        return res.status(404).json({
            message: "Workout not found"
        });
    }

    return res.status(200).json(workout);
}
