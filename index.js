require('dotenv').config();
const express = require('express');
const cors = require('cors');
const expedientesRoutes = require('./src/routes/expedientes.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/expedientes', expedientesRoutes);

// Ruta de salud — útil para verificar que el servidor responde
app.get('/health', (req, res) => {
  res.json({ status: 'ok', mensaje: 'Servidor funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});