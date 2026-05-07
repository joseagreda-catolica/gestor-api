import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './database.js';
import { router as tasksRouter } from './routes.js';

const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

app.use('/api', tasksRouter);

async function start() {
  await initializeDatabase();
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`CORS habilitado para http://localhost:5173`);
  });
}

start().catch(console.error);
