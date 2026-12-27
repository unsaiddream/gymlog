import express from 'express'
import { getAllWorkouts, getWorkoutById } from '../controllers/readController.js'
import { createWorkout, updateWorkout, deleteWorkout } from '../controllers/writeController.js'
import validateId from '../middleware/validateId.js'
import validateWorkout from '../middleware/validateWorkout.js'

const router = express.Router()

router.get('/', getAllWorkouts)
router.get('/:id', validateId, getWorkoutById)
router.post('/', validateWorkout, createWorkout)
router.put('/:id', validateId, validateWorkout, updateWorkout)
router.delete('/:id', validateId, deleteWorkout)

export default router
