import express from 'express'
import workoutRoutes from './routes/workoutRoutes.js'

const app = express()

app.use(express.json())
app.use(express.static('../client'))
app.use('/api/workouts', workoutRoutes)

export default app