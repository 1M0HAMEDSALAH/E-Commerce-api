const express = require('express');
const {
  addToCart,
  getMyCart,
  updateItemQuantity,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');

const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();

router.use(protect);

router.post('/add', addToCart);
router.get('/', getMyCart);
router.put('/update', updateItemQuantity);
router.delete('/remove/:productId', removeFromCart);
router.delete('/clear', clearCart);

module.exports = router;
