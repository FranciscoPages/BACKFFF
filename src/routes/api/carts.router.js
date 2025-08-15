import { Router } from 'express';
import {
  getCart,
  deleteProductFromCart,
  putAllProducts,
  putProductQuantity,
  deleteAllProducts
} from '../../controllers/carts.controller.js';
import CartModel from '../../models/cart.model.js';

const router = Router();

// GET carrito con populate
router.get('/:cid', getCart);

// POST agregar producto al carrito
router.post('/:cid/products/:pid', async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const { quantity = 1 } = req.body;

    const cart = await CartModel.findById(cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });

    const existing = cart.products.find(p => p.product.toString() === pid);
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      cart.products.push({ product: pid, quantity: Number(quantity) });
    }
    await cart.save();

    res.json(cart);
  } catch (err) {
    next(err);
  }
});

// DELETE un producto específico
router.delete('/:cid/products/:pid', deleteProductFromCart);

// PUT actualizar todos los productos
router.put('/:cid', putAllProducts);

// PUT actualizar solo cantidad de un producto
router.put('/:cid/products/:pid', putProductQuantity);

// DELETE vaciar carrito
router.delete('/:cid', deleteAllProducts);

export default router;
