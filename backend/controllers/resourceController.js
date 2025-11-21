// controllers/resourceController.js
const Resource = require('../models/Resource');

// Obtener todos los recursos
const getResources = async (req, res) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Crear un recurso
const createResource = async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Obtener uno por ID (opcional)
const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Recurso no encontrado' });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getResources,
  createResource,
  getResourceById
};
