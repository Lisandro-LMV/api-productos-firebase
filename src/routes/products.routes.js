// src/routes/products.routes.js
import express from 'express';
import {
  getProducts,
  getProduct,
  postProduct,
  deleteProduct
} from '../controllers/products.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas públicas
router.get('/', getProducts);
router.get('/:id', getProduct);

// Rutas protegidas
router.post('/create', authMiddleware, postProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
