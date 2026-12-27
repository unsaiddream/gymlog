const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

const validateWorkout = (req, res, next) => {
  const { exercise, weight, sets, reps, date } = req.body ?? {}
  const errors = []

  if (typeof exercise !== 'string' || exercise.trim().length === 0) {
    errors.push('exercise must be a non-empty string')
  }

  if (typeof weight !== 'number' || !Number.isFinite(weight) || weight < 0) {
    errors.push('weight must be a number >= 0')
  }

  if (!Number.isInteger(sets) || sets <= 0) {
    errors.push('sets must be a positive integer')
  }

  if (!Number.isInteger(reps) || reps <= 0) {
    errors.push('reps must be a positive integer')
  }

  if (typeof date !== 'string' || !DATE_REGEX.test(date) || Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    errors.push('date must be a valid string in YYYY-MM-DD format')
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    })
  }

  req.body.exercise = exercise.trim()
  next()
}

export default validateWorkout
