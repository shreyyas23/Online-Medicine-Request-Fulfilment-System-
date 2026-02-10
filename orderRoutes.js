const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
  updatePaymentStatus
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getOrders)
  .post(protect, authorize('admin', 'pharmacist'), createOrder);

router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, authorize('admin', 'pharmacist'), updateOrderStatus);
router.put('/:id/payment', protect, authorize('admin', 'pharmacist'), updatePaymentStatus);

module.exports = router;
