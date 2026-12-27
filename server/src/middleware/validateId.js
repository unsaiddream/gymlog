const validateId = (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'Invalid workout ID. ID must be a positive integer.'
    })
  }

  req.workoutId = id
  next()
}

export default validateId