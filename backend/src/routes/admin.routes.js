const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth.middleware')
const { isAdmin } = require('../middleware/admin.middleware')
const {
  getStats,
  getActivityStats,
  getUsers,
  getUserDetails,
  updateUserRole,
  deleteUser,
  getEvents,
  getEventDetails,
  deleteEvent,
  getGifts,
  deleteGift,
  getReservations,
  cancelReservation
} = require('../controllers/admin.controller')

router.use(protect, isAdmin)

// Dashboard
router.get('/stats', getStats)
router.get('/stats/activity', getActivityStats)

// Users
router.get('/users', getUsers)
router.get('/users/:id', getUserDetails)
router.patch('/users/:id/role', updateUserRole)
router.delete('/users/:id', deleteUser)

// Events
router.get('/events', getEvents)
router.get('/events/:id', getEventDetails)
router.delete('/events/:id', deleteEvent)

// Gifts
router.get('/gifts', getGifts)
router.delete('/gifts/:id', deleteGift)

// Reservations
router.get('/reservations', getReservations)
router.delete('/reservations/:id', cancelReservation)

module.exports = router