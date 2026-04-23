const Cart    = require('../models/Cart');
const Product = require('../models/Product');

// @route GET /api/cart
const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name images price sizes isActive');
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  res.json(cart);
};

// @route POST /api/cart/add
const addToCart = async (req, res) => {
  const { productId, size = 'M', quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product || !product.isActive) return res.status(404).json({ message: 'Product not found' });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const existingIndex = cart.items.findIndex(
    i => i.product.toString() === productId && i.size === size
  );

  if (existingIndex > -1) {
    cart.items[existingIndex].quantity += quantity;
  } else {
    cart.items.push({
      product: productId,
      name:    product.name,
      image:   product.images[0] || '',
      price:   product.price,
      size,
      quantity,
    });
  }

  await cart.save();
  const populated = await Cart.findById(cart._id).populate('items.product', 'name images price');
  res.json(populated);
};

// @route PUT /api/cart/:itemId
const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  const item = cart.items.id(req.params.itemId);
  if (!item) return res.status(404).json({ message: 'Item not found' });

  if (quantity <= 0) {
    cart.items.pull(req.params.itemId);
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  res.json(cart);
};

// @route DELETE /api/cart/:itemId
const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  cart.items.pull(req.params.itemId);
  await cart.save();
  res.json(cart);
};

// @route DELETE /api/cart/clear
const clearCart = async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.json({ message: 'Cart cleared' });
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
