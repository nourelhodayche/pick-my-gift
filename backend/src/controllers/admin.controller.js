const prisma = require('../lib/prisma')
const cloudinary = require('../config/cloudinary')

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

// Données pour le graphique d'activité : nb de créations par jour, sur les N derniers jours
const getActivityStats = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30

    const [usersByDay, eventsByDay, reservationsByDay] = await Promise.all([
      prisma.$queryRaw`
        SELECT DATE("createdAt") as date, COUNT(*)::int as count
        FROM "User"
        WHERE "createdAt" >= NOW() - INTERVAL '1 day' * ${days}
        GROUP BY DATE("createdAt")
        ORDER BY date ASC
      `,
      prisma.$queryRaw`
        SELECT DATE("createdAt") as date, COUNT(*)::int as count
        FROM "Event"
        WHERE "createdAt" >= NOW() - INTERVAL '1 day' * ${days}
        GROUP BY DATE("createdAt")
        ORDER BY date ASC
      `,
      prisma.$queryRaw`
        SELECT DATE("createdAt") as date, COUNT(*)::int as count
        FROM "Reservation"
        WHERE "createdAt" >= NOW() - INTERVAL '1 day' * ${days}
        GROUP BY DATE("createdAt")
        ORDER BY date ASC
      `
    ])

    res.json({ users: usersByDay, events: eventsByDay, reservations: reservationsByDay })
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
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' })
    }
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

// Détail complet d'un user : profil + events créés + réservations
const getUserDetails = async (req, res) => {
  try {
    const userId = parseInt(req.params.id)

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        emailVerified: true,
        createdAt: true,
        events: {
          select: {
            id: true,
            title: true,
            createdAt: true,
            _count: { select: { gifts: true, attendees: true } }
          },
          orderBy: { createdAt: 'desc' }
        },
        reservations: {
          include: {
            gift: {
              select: {
                id: true,
                name: true,
                event: { select: { id: true, title: true } }
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        },
        _count: { select: { events: true, reservations: true, attendingEvents: true } }
      }
    })

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const updateUserRole = async (req, res) => {
  try {
    const userId = parseInt(req.params.id)
    const { role } = req.body

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role, must be "user" or "admin"' })
    }

    if (userId === req.user.id) {
      return res.status(400).json({ message: 'Cannot change your own role' })
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, name: true, email: true, role: true }
    })

    res.json(user)
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' })
    }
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

const getEventDetails = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        owner: { select: { id: true, name: true, email: true } },
        gifts: {
          include: {
            reservation: {
              include: { user: { select: { id: true, name: true, email: true } } }
            }
          }
        },
        attendees: {
          include: { user: { select: { id: true, name: true, email: true } } }
        },
        invitation: true,
        _count: { select: { gifts: true, attendees: true } }
      }
    })

    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }

    res.json(event)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const deleteEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id)

    const event = await prisma.event.findUnique({ where: { id: eventId } })

    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }

    // Nettoyage de l'image Cloudinary si elle existe, avant suppression
    if (event.coverImagePublicId) {
      try {
        await cloudinary.uploader.destroy(event.coverImagePublicId)
      } catch (cloudErr) {
        console.error('Cloudinary deletion failed:', cloudErr.message)
      }
    }

    await prisma.event.delete({ where: { id: eventId } })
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

const getGifts = async (req, res) => {
  try {
    const gifts = await prisma.gift.findMany({
      include: {
        event: {
          select: { id: true, title: true, owner: { select: { id: true, name: true } } }
        },
        reservation: {
          include: { user: { select: { id: true, name: true } } }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    res.json(gifts)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const deleteGift = async (req, res) => {
  try {
    await prisma.gift.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ message: 'Gift deleted' })
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Gift not found' })
    }
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const cancelReservation = async (req, res) => {
  try {
    const reservationId = parseInt(req.params.id)

    const reservation = await prisma.reservation.findUnique({ where: { id: reservationId } })

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' })
    }

    // Suppression de la réservation + remise du gift en "available" dans la même transaction
    await prisma.$transaction([
      prisma.reservation.delete({ where: { id: reservationId } }),
      prisma.gift.update({
        where: { id: reservation.giftId },
        data: { status: 'available' }
      })
    ])

    res.json({ message: 'Reservation cancelled' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

module.exports = {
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
}