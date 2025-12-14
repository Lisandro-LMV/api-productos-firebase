// src/controllers/products.controller.js
import { getAllProducts, getProductById, createProduct, deleteProductById } from '../services/products.service.js';

// GET /api/products
export const getProducts = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos', error: error.message });
  }
};

// GET /api/products/:id
export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductById(id);

    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener producto', error: error.message });
  }
};

// POST /api/products/create
export const postProduct = async (req, res) => {
  try {
    const { title, price, category, description, image } = req.body;

    if (!title || !price || !category) {
      return res.status(400).json({ message: 'Faltan datos obligatorios: title, price o category' });
    }

    const newProduct = await createProduct({ title, price, category, description, image });
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto', error: error.message });
  }
};

// DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteProductById(id);
    res.json({ message: 'Producto eliminado correctamente 🚀' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar producto', error: error.message });
  }
};
