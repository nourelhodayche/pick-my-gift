const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth.middleware')
const prisma = require('../lib/prisma')

// GET mes notifications
router.get('/', protect, async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 20
    })
    res.json(notifications)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Mark all as read
router.patch('/read-all', protect, async (req, res) => {
  try {
    await prisma.notification.updateMany({
      where: { userId: req.user.id, read: false },
      data: { read: true }
    })
    res.json({ message: 'All marked as read' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// Mark one as read
router.patch('/:id/read', protect, async (req, res) => {
  try {
    await prisma.notification.update({
      where: { id: parseInt(req.params.id) },
      data: { read: true }
    })
    res.json({ message: 'Marked as read' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

module.exports = router