const express = require('express');
const router = express.Router();
const Publicacion = require('../models/Publicacion');
const Comentario = require('../models/Comentario');

// Crear publicación
router.post('/', async (req, res) => {
  try {
    const { autor, contenido, imagen } = req.body;
    const publicacion = new Publicacion({ autor, contenido, imagen });
    await publicacion.save();
    res.status(201).json({ mensaje: '✅ Publicación creada', publicacion });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener todas las publicaciones
router.get('/', async (req, res) => {
  try {
    const publicaciones = await Publicacion.find()
      .populate('autor', 'nombre fotoPerfil')
      .populate({
        path: 'comentarios',
        populate: {
          path: 'autor',
          select: 'nombre fotoPerfil'
        }
      })
      .sort({ fechaCreacion: -1 });
    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Dar like
router.put('/like/:id', async (req, res) => {
  try {
    const { usuarioId } = req.body;
    await Publicacion.findByIdAndUpdate(req.params.id, {
      $addToSet: { likes: usuarioId }
    });
    res.json({ mensaje: '✅ Like agregado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Quitar like
router.put('/unlike/:id', async (req, res) => {
  try {
    const { usuarioId } = req.body;
    await Publicacion.findByIdAndUpdate(req.params.id, {
      $pull: { likes: usuarioId }
    });
    res.json({ mensaje: '✅ Like eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Editar publicación
router.put('/:id', async (req, res) => {
  try {
    const { contenido } = req.body;
    const publicacion = await Publicacion.findByIdAndUpdate(
      req.params.id,
      { contenido },
      { new: true }
    );
    res.json({ mensaje: '✅ Publicación editada', publicacion });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar publicación
router.delete('/:id', async (req, res) => {
  try {
    await Publicacion.findByIdAndDelete(req.params.id);
    res.json({ mensaje: '✅ Publicación eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;