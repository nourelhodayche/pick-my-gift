const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth.middleware')
const { isAdmin } = require('../middleware/admin.middleware')
const {
  getStats,
  getUsers,
  deleteUser,
  getEvents,
  deleteEvent,
  getReservations
} = require('../controllers/admin.controller')

router.use(protect, isAdmin)

router.get('/stats', getStats)
router.get('/users', getUsers)
router.delete('/users/:id', deleteUser)
router.get('/events', getEvents)
router.delete('/events/:id', deleteEvent)
router.get('/reservations', getReservations)

module.exports = router