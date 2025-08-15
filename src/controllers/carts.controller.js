import {
  getCartById,
  removeProduct,
  updateAllProducts,
  updateQuantity,
  emptyCart
} from '../services/carts.service.js';

export async function getCart(req, res, next) {
  try {
    const cart = await getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    next(err);
  }
}

export async function deleteProductFromCart(req, res, next) {
  try {
    const cart = await removeProduct(req.params.cid, req.params.pid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    next(err);
  }
}

export async function putAllProducts(req, res, next) {
  try {
    const { products } = req.body;
    if (!Array.isArray(products)) {
      return res.status(400).json({ status: 'error', message: 'products debe ser un arreglo' });
    }
    const cart = await updateAllProducts(req.params.cid, products);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    next(err);
  }
}

export async function putProductQuantity(req, res, next) {
  try {
    const { quantity } = req.body;
    if (typeof quantity !== 'number' || quantity < 1) {
      return res.status(400).json({ status: 'error', message: 'quantity debe ser >= 1' });
    }
    const cart = await updateQuantity(req.params.cid, req.params.pid, quantity);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    next(err);
  }
}

export async function deleteAllProducts(req, res, next) {
  try {
    const cart = await emptyCart(req.params.cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    next(err);
  }
}
