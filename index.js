const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rutas
const usuariosRoutes = require('./routes/usuarios');
const publicacionesRoutes = require('./routes/publicaciones');
const comentariosRoutes = require('./routes/comentarios');
app.use('/usuarios', usuariosRoutes);
app.use('/publicaciones', publicacionesRoutes);
app.use('/comentarios', comentariosRoutes);

// Conectar MongoDB y arrancar servidor
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado');
    app.listen(3000, () => console.log('🚀 Servidor en puerto 3000'));
  })
  .catch(err => console.error('❌ Error:', err));