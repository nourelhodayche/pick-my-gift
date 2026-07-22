const prisma = require('../lib/prisma')
const { v4: uuidv4 } = require('uuid')
const cloudinary = require('../config/cloudinary')

// Fonction utilitaire pour uploader le buffer reçu vers Cloudinary
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'pickmygift/events' },
      (error, result) => (error ? reject(error) : resolve(result))
    )
    stream.end(fileBuffer)
  })
}

const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, eventType, guestCount } = req.body

    if (!title) {
      return res.status(400).json({ message: 'Title is required' })
    }

    let coverImage = null
    let coverImagePublicId = null
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer)
      coverImage = uploadResult.secure_url
      coverImagePublicId = uploadResult.public_id
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: date ? new Date(date) : null,
        location,
        eventType,
        guestCount: guestCount ? parseInt(guestCount) : null,
        coverImage,
        coverImagePublicId,
        ownerId: req.user.id
      }
    })

    // Auto-generate invitation token
    const invitation = await prisma.invitation.create({
      data: {
        token: uuidv4(),
        eventId: event.id
      }
    })

    res.status(201).json({ ...event, inviteToken: invitation.token })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getMyEvents = async (req, res) => {
  try {
    const created = await prisma.event.findMany({
      where: { ownerId: req.user.id },
      include: {
        gifts: true,
        invitation: true,
        attendees: {
          include: {
            user: { select: { id: true, name: true } }
          },
          take: 5
        },
        _count: { select: { attendees: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    const attendingRaw = await prisma.eventAttendee.findMany({
      where: { userId: req.user.id },
      include: {
        event: {
          include: {
            gifts: true,
            invitation: true,
            owner: { select: { id: true, name: true, email: true } },
            _count: { select: { attendees: true } }
          }
        }
      }
    })

    const attending = attendingRaw.map(a => a.event)

    res.json({ created, attending })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getEventById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        owner: { select: { id: true, name: true, email: true } },
        gifts: {
          include: {
            reservation: {
              include: { user: { select: { id: true, name: true } } }
            }
          }
        },
        invitation: true,
        attendees: {
          include: {
            user: { select: { id: true, name: true, email: true } }
          }
        },
        _count: { select: { attendees: true } }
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
    const event = await prisma.event.findUnique({
      where: { id: parseInt(req.params.id) }
    })

    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }

    if (event.ownerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    // Supprime l'image sur Cloudinary si elle existe, avant de supprimer l'event
    if (event.coverImagePublicId) {
      try {
        await cloudinary.uploader.destroy(event.coverImagePublicId)
      } catch (cloudErr) {
        console.error('Cloudinary deletion failed:', cloudErr.message)
      }
    }

    await prisma.event.delete({ where: { id: parseInt(req.params.id) } })

    res.json({ message: 'Event deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const updateEvent = async (req, res) => {
  try {
    const { title, description, date, location, eventType, guestCount, removeCoverImage } = req.body
    const eventId = parseInt(req.params.id)

    const event = await prisma.event.findUnique({ where: { id: eventId } })

    if (!event) return res.status(404).json({ message: 'Event not found' })
    if (event.ownerId !== req.user.id) return res.status(403).json({ message: 'Not authorized' })

    let coverImage = event.coverImage
    let coverImagePublicId = event.coverImagePublicId

    if (req.file) {
      // Nouvelle image envoyée → supprime l'ancienne sur Cloudinary, upload la nouvelle
      if (event.coverImagePublicId) {
        try {
          await cloudinary.uploader.destroy(event.coverImagePublicId)
        } catch (cloudErr) {
          console.error('Cloudinary deletion failed:', cloudErr.message)
        }
      }
      const uploadResult = await uploadToCloudinary(req.file.buffer)
      coverImage = uploadResult.secure_url
      coverImagePublicId = uploadResult.public_id
    } else if (removeCoverImage === 'true') {
      // Suppression volontaire de la photo, sans nouvelle image envoyée
      if (event.coverImagePublicId) {
        try {
          await cloudinary.uploader.destroy(event.coverImagePublicId)
        } catch (cloudErr) {
          console.error('Cloudinary deletion failed:', cloudErr.message)
        }
      }
      coverImage = null
      coverImagePublicId = null
    }
    // sinon (ni fichier, ni suppression demandée) → on garde l'image existante telle quelle

    const updated = await prisma.event.update({
      where: { id: eventId },
      data: {
        title,
        description,
        date: date ? new Date(date) : null,
        location,
        eventType,
        guestCount: guestCount ? parseInt(guestCount) : null,
        coverImage,
        coverImagePublicId
      }
    })

    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

module.exports = { createEvent, getMyEvents, getEventById, deleteEvent, updateEvent }