import { Router } from 'express';
import { getProducts } from '../../controllers/products.controller.js';
import ProductModel from '../../models/product.model.js';

const router = Router();

// GET /api/products con paginación, filtros y orden
router.get('/', getProducts);

// GET /api/products/:pid → obtener un producto específico
router.get('/:pid', async (req, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.pid).lean();
    if (!product) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.json({ status: 'success', payload: product });
  } catch (err) {
    next(err);
  }
});

export default router;
