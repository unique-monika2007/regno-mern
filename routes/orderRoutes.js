const express = require('express');
const router  = express.Router();
const {
  createOrder, getMyOrders, getOrder,
  payOrder, deliverOrder, updateStatus, getAllOrders
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');

router.post('/',           protect, createOrder);
router.get('/myorders',    protect, getMyOrders);
router.get('/',            protect, admin, getAllOrders);
router.get('/:id',         protect, getOrder);
router.put('/:id/pay',     protect, payOrder);
router.put('/:id/deliver', protect, admin, deliverOrder);
router.put('/:id/status',  protect, admin, updateStatus);

module.exports = router;
