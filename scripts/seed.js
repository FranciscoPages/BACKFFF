// scripts/seed.js
import mongoose from 'mongoose';
import ProductModel from '../src/models/product.model.js';
import CartModel from '../src/models/cart.model.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/mi_tienda';

const productsData = [
  {
    title: 'Camiseta Roja',
    description: 'Camiseta de algodón color rojo',
    price: 19.99,
    category: 'Ropa',
    status: true,
    stock: 50,
    thumbnails: ['https://example.com/camiseta-roja.jpg'],
    code: 'CAM001'
  },
  {
    title: 'Pantalón Azul',
    description: 'Pantalón vaquero azul',
    price: 39.99,
    category: 'Ropa',
    status: true,
    stock: 40,
    thumbnails: ['https://example.com/pantalon-azul.jpg'],
    code: 'PAN001'
  },
  {
    title: 'Zapatillas Deportivas',
    description: 'Zapatillas cómodas para running',
    price: 59.99,
    category: 'Calzado',
    status: true,
    stock: 30,
    thumbnails: ['https://example.com/zapatillas.jpg'],
    code: 'ZAP001'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones existentes
    await ProductModel.deleteMany({});
    await CartModel.deleteMany({});

    // Insertar productos
    const products = await ProductModel.insertMany(productsData);
    console.log(`✅ ${products.length} productos insertados`);

    // Crear carrito de prueba
    const cart = await CartModel.create({
      products: [
        { product: products[0]._id, quantity: 2 },
        { product: products[2]._id, quantity: 1 }
      ]
    });

    console.log('✅ Carrito de prueba creado:', cart._id);

    await mongoose.disconnect();
    console.log('✅ Desconectado de MongoDB');
  } catch (err) {
    console.error('❌ Error al sembrar datos:', err);
    await mongoose.disconnect();
  }
}

seed();
