import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());


app.get('/', (req, res) => {
  res.json({ message: 'API funcionando correctamente 🚀' });
});

import productsRoutes from './routes/products.routes.js';


app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);


app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
