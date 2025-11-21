const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  recurso: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fecha: { type: String, required: true }, 
  hora: { type: String, required: true },
  detalles: { type: String },
  estado: {
    type: String,
    enum: ['PENDIENTE', 'APROBADA', 'RECHAZADA'],
    default: 'PENDIENTE'
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);


