const express = require('express');
const router = express.Router();
const Comentario = require('../models/Comentario');
const Publicacion = require('../models/Publicacion');

// Agregar comentario
router.post('/', async (req, res) => {
  try {
    const { autor, publicacion, contenido } = req.body;
    const comentario = new Comentario({ autor, publicacion, contenido });
    await comentario.save();
    await Publicacion.findByIdAndUpdate(publicacion, {
      $push: { comentarios: comentario._id }
    });
    res.status(201).json({ mensaje: '✅ Comentario agregado', comentario });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar comentario
router.delete('/:id', async (req, res) => {
  try {
    const comentario = await Comentario.findByIdAndDelete(req.params.id);
    await Publicacion.findByIdAndUpdate(comentario.publicacion, {
      $pull: { comentarios: comentario._id }
    });
    res.json({ mensaje: '✅ Comentario eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;