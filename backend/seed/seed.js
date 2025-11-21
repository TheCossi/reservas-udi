require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Resource = require('../models/Resource');

const run = async () => {
  await connectDB();
  console.log('Seeding...');
  await User.deleteMany();
  await Resource.deleteMany();

  const admin = new User({ name: 'Admin UDI', email: 'admin@udi.edu', password: 'Admin123!', role: 'ADMIN' });
  const gestor = new User({ name: 'Gestor UDI', email: 'gestor@udi.edu', password: 'Gestor123!', role: 'GESTOR' });
  const docente = new User({ name: 'Docente UDI', email: 'docente@udi.edu', password: 'Docente123!', role: 'DOCENTE' });
  await admin.save(); await gestor.save(); await docente.save();

  const sala = new Resource({ name: 'Sala Innovacion 1', type: 'SALA', capacity: 8 });
  const kit = new Resource({ name: 'Kit Arduino 01', type: 'EQUIPO' });
  await sala.save(); await kit.save();

  console.log('Seed finished');
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
