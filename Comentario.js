const mongoose = require('mongoose');

const comentarioSchema = new mongoose.Schema({
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  publicacion: { type: mongoose.Schema.Types.ObjectId, ref: 'Publicacion', required: true },
  contenido: { type: String, required: true },
  fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comentario', comentarioSchema);