const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// Registrar usuario
router.post('/registro', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    const usuario = new Usuario({ nombre, email, password });
    await usuario.save();
    res.status(201).json({ mensaje: '✅ Usuario registrado', usuario });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener todos los usuarios
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Seguir usuario
router.put('/seguir/:id', async (req, res) => {
  try {
    const { usuarioId } = req.body;
    await Usuario.findByIdAndUpdate(req.params.id, {
      $addToSet: { seguidores: usuarioId }
    });
    await Usuario.findByIdAndUpdate(usuarioId, {
      $addToSet: { siguiendo: req.params.id }
    });
    res.json({ mensaje: '✅ Siguiendo usuario' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { nombre, password } = req.body;
    const usuario = await Usuario.findOne({ nombre, password });
    if(!usuario){
      return res.status(401).json({ error: 'Datos incorrectos' });
    }
    res.json({ mensaje: '✅ Login correcto', usuario });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Actualizar perfil
router.put('/:id', async (req, res) => {
  try {
    const { nombre, bio, foto } = req.body;
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      { nombre, bio, fotoPerfil: foto },
      { new: true }
    );
    res.json({ mensaje: '✅ Perfil actualizado', usuario });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;