import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import materials from './routes/materials';
import works from './routes/works';
import movements from './routes/movements';
import { pool } from './db';

dotenv.config();

const app = express();

/**
 * 1️⃣ CORS
 * - Incluyo también 'http://localhost:3000' por si algún día pruebas CRA.
 * - credentials: true solo si usas cookies/sesiones; si no, puede quedar en false.
 */
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:4000'],
  credentials: false
}));

/**
 * 2️⃣ Middleware para parsear JSON
 * - Debe ir antes de las rutas.
 */
app.use(express.json());

/**
 * 3️⃣ Health check y prueba de conexión a DB
 * - Útil para saber si el backend y la DB están vivos.
 */
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (err) {
    console.error('Error en health check:', err);
    res.status(500).json({ ok: false });
  }
});

/**
 * 4️⃣ Rutas principales
 */
app.use('/api/materials', materials);
app.use('/api/works', works);
app.use('/api/movements', movements);

/**
 * 5️⃣ Manejo de rutas no encontradas
 * - Esto ayuda a que si el frontend llama a una ruta inexistente,
 *   el backend responda con un 404 claro en vez de colgarse.
 */
app.use((_req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

/**
 * 6️⃣ Arranque del servidor
 */
const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`✅ API escuchando en http://localhost:${port}`);
});
