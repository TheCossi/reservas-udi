require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// CORS: permite que el frontend (localhost:5173) se comunique con el backend
app.use(cors({
  origin: "http://localhost:5173",  
  credentials: true
}));

app.use(express.json());

const authRoutes = require('./routes/auth.js');
const resourceRoutes = require('./routes/resources.js');
const reservationRoutes = require('./routes/reservations.js');


app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/reservations', reservationRoutes);

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log('Error MongoDB:', err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));

