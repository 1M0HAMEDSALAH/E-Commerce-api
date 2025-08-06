const express = require('express');
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  payOrder
} = require('../controllers/orderController');

const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/', placeOrder);
router.get('/my', getMyOrders);
router.get('/', getAllOrders); // admin
router.put('/:id/status', updateOrderStatus); // admin
router.put('/:id/pay', payOrder); // المستخدم يدفع للطلب


module.exports = router;
