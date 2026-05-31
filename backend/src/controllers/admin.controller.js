const prisma = require('../lib/prisma')

const getStats = async (req, res) => {
  try {
    const [users, events, gifts, reservations] = await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.gift.count(),
      prisma.reservation.count()
    ])
    res.json({ users, events, gifts, reservations })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true, name: true, email: true, role: true, createdAt: true,
        _count: { select: { events: true, reservations: true } }
      },
      orderBy: { createdAt: 'desc' }
    })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const deleteUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id)

    if (userId === req.user.id) {
      return res.status(400).json({ message: 'Cannot delete your own account' })
    }

    await prisma.user.delete({ where: { id: userId } })
    res.json({ message: 'User deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        owner: { select: { id: true, name: true, email: true } },
        _count: { select: { gifts: true, attendees: true } }
      },
      orderBy: { createdAt: 'desc' }
    })
    res.json(events)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const deleteEvent = async (req, res) => {
  try {
    await prisma.event.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ message: 'Event deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getReservations = async (req, res) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        gift: {
          include: {
            event: { select: { id: true, title: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    res.json(reservations)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

module.exports = { getStats, getUsers, deleteUser, getEvents, deleteEvent, getReservations }