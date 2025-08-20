import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const router = express.Router();

// Middleware: ensure cart cookie and doc
router.use(async (req, res, next) => {
  try {
    let { cartId } = req.cookies || {};
    if (!cartId) {
      cartId = uuidv4();
      res.cookie('cartId', cartId, {
        httpOnly: true,
        sameSite: 'lax',
        secure: false, // set true behind HTTPS
        maxAge: 1000 * 60 * 60 * 24 * 30
      });
    }
    let cart = await Cart.findOne({ cartId });
    if (!cart) {
      cart = await Cart.create({ cartId, items: [] });
    }
    req.cart = cart;
    next();
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to initialize cart' });
  }
});

// GET current cart with populated products
router.get('/', async (req, res) => {
  const cart = await Cart.findById(req.cart._id).populate('items.product');
  res.json(cart);
});

// Add or update an item
router.post('/items', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty || qty < 1) return res.status(400).json({ error: 'Invalid payload' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const cart = req.cart;
    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx >= 0) {
      cart.items[idx].qty = qty;
    } else {
      cart.items.push({ product: productId, qty });
    }
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// Update quantity
router.patch('/items/:productId', async (req, res) => {
  try {
    const { qty } = req.body;
    if (!qty || qty < 1) return res.status(400).json({ error: 'Invalid qty' });
    const productId = req.params.productId;
    const cart = req.cart;
    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx === -1) return res.status(404).json({ error: 'Item not in cart' });
    cart.items[idx].qty = qty;
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// Remove item
router.delete('/items/:productId', async (req, res) => {
  try {
    const productId = req.params.productId;
    const cart = req.cart;
    cart.items = cart.items.filter(i => i.product.toString() != productId);
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// Clear cart
router.delete('/', async (req, res) => {
  try {
    const cart = req.cart;
    cart.items = [];
    await cart.save();
    res.json(await cart.populate('items.product'));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

export default router;
