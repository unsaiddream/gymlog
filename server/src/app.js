import { fileURLToPath } from 'node:url'
import express from 'express'
import workoutRoutes from './routes/workoutRoutes.js'
import logger from './middleware/logger.js'
import notFound from './middleware/notFound.js'
import errorHandler from './middleware/errorHandler.js'

const app = express()

app.use(logger)
app.use(express.json())
app.use(express.static(fileURLToPath(new URL('../../client/', import.meta.url))))
app.use('/api/workouts', workoutRoutes)
app.use(notFound)
app.use(errorHandler)

export default app
