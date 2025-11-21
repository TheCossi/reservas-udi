const Reservation = require('../models/Reservation');
const Resource = require('../models/Resource');

const overlapsApproved = async (resourceId, start, end) => {
  return Reservation.exists({
    resource: resourceId,
    status: 'APROBADA',
    $or: [
      { start: { $lt: end, $gte: start } },
      { end: { $gt: start, $lte: end } },
      { start: { $lte: start }, end: { $gte: end } }
    ]
  });
};

const listReservations = async (req, res) => {
  const user = req.user;
  try {
    if (user.role === 'GESTOR' || user.role === 'ADMIN') {
      const all = await Reservation.find().populate('user', 'name email').populate('resource');
      return res.json(all);
    }
    const mine = await Reservation.find({ user: user._id }).populate('resource');
    res.json(mine);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createReservation = async (req, res) => {
  try {
    const { resource: resourceId, start, end, purpose } = req.body;
    const resource = await Resource.findById(resourceId);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    if (resource.status === 'FUERA_DE_SERVICIO') return res.status(400).json({ message: 'Resource out of service' });

    const hasOverlap = await overlapsApproved(resourceId, new Date(start), new Date(end));
    if (hasOverlap) return res.status(400).json({ message: 'Time conflict with existing approved reservation' });

    const r = new Reservation({ user: req.user._id, resource: resourceId, start, end, purpose });
    await r.save();
    res.status(201).json(r);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; 
    const reservation = await Reservation.findById(id);
    if (!reservation) return res.status(404).json({ message: 'No reservation' });

    if (status === 'APROBADA') {
      const otherOverlap = await Reservation.exists({
        _id: { $ne: reservation._id },
        resource: reservation.resource,
        status: 'APROBADA',
        $or: [
          { start: { $lt: reservation.end, $gte: reservation.start } },
          { end: { $gt: reservation.start, $lte: reservation.end } },
          { start: { $lte: reservation.start }, end: { $gte: reservation.end } }
        ]
      });
      if (otherOverlap) return res.status(400).json({ message: 'Conflict with another approved reservation' });
    }

    reservation.status = status || reservation.status;
    await reservation.save();
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { listReservations, createReservation, updateReservation };
