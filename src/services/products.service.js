// src/services/products.service.js
import { collection, addDoc, getDocs, doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase.js';

// Obtener todos los productos
export const getAllProducts = async () => {
  try {
    const productsCol = collection(db, 'products');
    const productsSnapshot = await getDocs(productsCol);
    const productsList = productsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return productsList;
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return [];
  }
};

// Obtener un producto por ID
export const getProductById = async (id) => {
  try {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return { id: docSnap.id, ...docSnap.data() };
  } catch (error) {
    console.error('Error al obtener producto por ID:', error);
    return null;
  }
};

// Crear un nuevo producto
export const createProduct = async (productData) => {
  try {
    const productsCol = collection(db, 'products');
    const docRef = await addDoc(productsCol, productData);
    return { id: docRef.id, ...productData };
  } catch (error) {
    console.error('Error al crear producto:', error);
    throw error;
  }
};

// Borrar un producto por ID
export const deleteProductById = async (id) => {
  try {
    const docRef = doc(db, 'products', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw error;
  }
};
