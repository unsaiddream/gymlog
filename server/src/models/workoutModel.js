const workouts = [
    {
        id: 1,
        exercise: "Bench Press",
        weight: 80,
        sets: 4,
        reps: 10,
        date: "2026-12-27"
    },
    {
        id: 2,
        exercise: "Squat",
        weight: 100,
        sets: 3,
        reps: 8,
        date: "2026-12-26"
    },
    {
        id: 3,
        exercise: "Deadlift",
        weight: 120,
        sets: 3,
        reps: 5,
        date: "2026-12-25"
    }
];

let nextId = 4;

function getAllWorkouts(search = "") {
    return workouts.filter(workout =>
        workout.exercise.toLowerCase().includes(search.toLowerCase())
    );
}

function getWorkoutById(id) {
    return workouts.find(workout => workout.id === Number(id));
}

function createWorkout(data) {
    const workout = {
        id: nextId++,
        exercise: data.exercise,
        weight: data.weight,
        sets: data.sets,
        reps: data.reps,
        date: data.date
    };

    workouts.push(workout);
    return workout;
}

function updateWorkout(id, data) {
    const workout = getWorkoutById(id);
    if (!workout) return null;

    for (const key of ["exercise", "weight", "sets", "reps", "date"]) {
        if (data[key] !== undefined) {
            workout[key] = data[key];
        }
    }

    return workout;
}

function deleteWorkout(id) {
    const index = workouts.findIndex(w => w.id === Number(id));
    if (index === -1) return false;

    workouts.splice(index, 1);
    return true;
}

module.exports = {
    getAllWorkouts,
    getWorkoutById,
    createWorkout,
    updateWorkout,
    deleteWorkout
};