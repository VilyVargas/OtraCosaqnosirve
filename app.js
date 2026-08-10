import express from 'express';
import cors from 'cors';
import gatosRoutes from './routes/gatos.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use(gatosRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'ruta no registrada' });
});

export default app;