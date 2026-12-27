import * as model from '../models/workoutModel.js'

export function createWorkout(req, res) {
  return res.status(201).json(model.createWorkout(req.body))
}

export function updateWorkout(req, res) {
  const workout = model.updateWorkout(req.workoutId, req.body)
  if (!workout) return res.status(404).json({ message: 'Workout not found' })
  return res.json(workout)
}

export function deleteWorkout(req, res) {
  if (!model.deleteWorkout(req.workoutId)) {
    return res.status(404).json({ message: 'Workout not found' })
  }
  return res.status(204).end()
}
