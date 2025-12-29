const express = require('express')
const workoutController = require('../controllers/workoutController')
const authorization = require('../middlewares/authorization')

const router = express.Router()

// Authorization
router.use(authorization)
// Get all workouts
router.get('/', workoutController.index)

// Get a single workout
router.get('/:id', workoutController.show)

// Post a new workout
router.post('/', workoutController.store)

// Delete a single workout
router.delete('/:id', workoutController.destroy)

// Update a single workout
router.patch('/:id', workoutController.update)

module.exports = router