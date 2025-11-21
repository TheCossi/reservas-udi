// routes/reservations.js
const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const { protect } = require('../middlewares/auth');

// Crea reserva
router.post('/', protect, async (req, res) => {
  try {
    const { recurso, fecha, hora, detalles } = req.body;

    // Valida campos obligatorios
    if (!recurso || !fecha || !hora) {
      return res.status(400).json({ message: 'Faltan datos obligatorios' });
    }

    const reservation = await Reservation.create({
      recurso,
      usuario: req.user._id,
      fecha,
      hora,
      detalles
    });

    await reservation.populate('recurso').populate('usuario');

    res.status(201).json(reservation);
  } catch (err) {
    console.error('Error creando reserva:', err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Mis reservas
router.get('/mis-reservas', protect, async (req, res) => {
  try {
    const reservations = await Reservation.find({ usuario: req.user._id })
      .populate('recurso')
      .sort({ fecha: 1, hora: 1 });
    res.json(reservations);
  } catch (err) {
    console.error('Error obteniendo reservas:', err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

module.exports = router;
