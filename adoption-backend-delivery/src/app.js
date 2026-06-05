import express from 'express';
import mongoose from 'mongoose';
import adoptionRouter from './routes/adoption.router.js';

const app = express();
app.use(express.json());

// Enrutador evaluado
app.use('/api/adoptions', adoptionRouter);

// Conexión segura a la Base de Datos
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/adoption_test';
mongoose.connect(MONGO_URL)
  .then(() => console.log('[DATABASE] Conexión establecida con éxito.'))
  .catch(err => console.error('[DATABASE] Error de conexión:', err));

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`[NETWORK] Servidor corriendo en http://localhost:${PORT}`);
});

export default app;
