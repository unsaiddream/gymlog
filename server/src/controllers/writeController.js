// Временное хранилище до подключения общей модели из server/src/models
export const workouts = [
  {
    id: 1,
    exercise: 'Bench Press',
    weight: 80,
    sets: 4,
    reps: 10,
    date: '2026-12-27'
  }
]

let nextId = 2

export const createWorkout = (req, res) => {
  const { exercise, weight, sets, reps, date } = req.body

  const newWorkout = {
    id: nextId++,
    exercise: exercise.trim(),
    weight,
    sets,
    reps,
    date
  }

  workouts.push(newWorkout)
  res.status(201).json(newWorkout)
}

export const updateWorkout = (req, res) => {
  const index = workouts.findIndex((w) => w.id === req.workoutId)

  if (index === -1) {
    return res.status(404).json({
      error: `Workout with id ${req.workoutId} not found`
    })
  }

  const { exercise, weight, sets, reps, date } = req.body

  workouts[index] = {
    id: req.workoutId,
    exercise: exercise.trim(),
    weight,
    sets,
    reps,
    date
  }

  res.status(200).json(workouts[index])
}

export const deleteWorkout = (req, res) => {
  const index = workouts.findIndex((w) => w.id === req.workoutId)

  if (index === -1) {
    return res.status(404).json({
      error: `Workout with id ${req.workoutId} not found`
    })
  }

  const [deleted] = workouts.splice(index, 1)
  res.status(200).json({
    message: 'Workout deleted successfully',
    workout: deleted
  })
}