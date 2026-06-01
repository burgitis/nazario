const mongoose = require('mongoose');

const publicacionSchema = new mongoose.Schema({
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  contenido: { type: String, required: true },
  imagen: { type: String, default: '' },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' }],
  comentarios: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comentario' }],
  fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Publicacion', publicacionSchema);