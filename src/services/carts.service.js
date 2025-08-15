import CartModel from '../models/cart.model.js';

export async function getCartById(cid) {
  return CartModel.findById(cid).populate('products.product').lean();
}

export async function removeProduct(cid, pid) {
  const cart = await CartModel.findById(cid);
  if (!cart) return null;
  cart.products = cart.products.filter(p => p.product.toString() !== pid);
  await cart.save();
  return cart;
}

export async function updateAllProducts(cid, products) {
  return CartModel.findByIdAndUpdate(cid, { products }, { new: true });
}

export async function updateQuantity(cid, pid, quantity) {
  const cart = await CartModel.findById(cid);
  if (!cart) return null;
  const item = cart.products.find(p => p.product.toString() === pid);
  if (item) {
    item.quantity = quantity;
    await cart.save();
  }
  return cart;
}

export async function emptyCart(cid) {
  return CartModel.findByIdAndUpdate(cid, { products: [] }, { new: true });
}
