import { Router } from 'express';
import { paginateProducts } from '../services/products.service.js';
import ProductModel from '../models/product.model.js';
import { getCartById } from '../services/carts.service.js';

const router = Router();

router.get('/', (req, res) => res.redirect('/products'));

// Listado de productos con paginación y filtros
router.get('/products', async (req, res, next) => {
  try {
    const { limit = 10, page = 1, sort, query, cartId } = req.query;
    const dto = await paginateProducts({ limit, page, sort, query });
    res.render('products', { ...dto, cartId: cartId || '' });
  } catch (err) {
    next(err);
  }
});

// Detalle de un producto
router.get('/products/:pid', async (req, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.pid).lean();
    if (!product) {
      return res.status(404).render('notfound', { message: 'Producto no encontrado' });
    }
    res.render('productDetail', { product });
  } catch (err) {
    next(err);
  }
});

// Vista de un carrito específico
router.get('/carts/:cid', async (req, res, next) => {
  try {
    const cart = await getCartById(req.params.cid);
    if (!cart) {
      return res.status(404).render('notfound', { message: 'Carrito no encontrado' });
    }
    res.render('cart', { cart });
  } catch (err) {
    next(err);
  }
});

export default router;
