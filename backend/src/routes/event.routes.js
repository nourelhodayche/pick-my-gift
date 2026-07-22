const express = require('express')
const router = express.Router()
const multer = require('multer')
const { createEvent, getMyEvents, getEventById, deleteEvent, updateEvent } = require('../controllers/event.controller')
const { protect } = require('../middleware/auth.middleware')

const upload = multer({ storage: multer.memoryStorage() })

router.post('/', protect, upload.single('coverImage'), createEvent)
router.get('/mine', protect, getMyEvents)
router.get('/:id', protect, getEventById)
router.delete('/:id', protect, deleteEvent)
router.put('/:id', protect, upload.single('coverImage'), updateEvent)

module.exports = router