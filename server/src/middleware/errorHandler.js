const errorHandler = (err, req, res, next) => {
  console.error(err)

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON syntax in request body'
    })
  }

  const statusCode = err.statusCode || err.status || 500
  const message = statusCode === 500 ? 'Internal server error' : err.message

  res.status(statusCode).json({
    error: message
  })
}

export default errorHandler