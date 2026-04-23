const express = require('express');
const router  = express.Router();
const User    = require('../models/User');
const { protect, admin } = require('../middleware/auth');

// @route GET /api/users (admin)
router.get('/', protect, admin, async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// @route GET /api/users/:id (admin)
router.get('/:id', protect, admin, async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// @route DELETE /api/users/:id (admin)
router.delete('/:id', protect, admin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User removed' });
});

// @route POST /api/users/wishlist/toggle
router.post('/wishlist/toggle', protect, async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);
  const idx  = user.wishlist.indexOf(productId);
  if (idx > -1) user.wishlist.splice(idx, 1);
  else user.wishlist.push(productId);
  await user.save();
  res.json({ wishlist: user.wishlist });
});

module.exports = router;
