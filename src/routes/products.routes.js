import express from 'express';
import {
  getProducts,
  getProduct,
  postProduct,
  deleteProduct
} from '../controllers/products.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();


router.get('/', getProducts);
router.get('/:id', getProduct);


router.post('/create', authMiddleware, postProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
