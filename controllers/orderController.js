const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// تأكيد الطلب من السلة
const placeOrder = async (req, res) => {
  const userId = req.user._id;

  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  let total = 0;
  const orderItems = cart.items.map(item => {
    total += item.product.price * item.quantity;
    return {
      product: item.product._id,
      quantity: item.quantity
    };
  });

  const order = await Order.create({
    user: userId,
    items: orderItems,
    totalPrice: total,
    paymentMethod: req.body.paymentMethod || 'cash',
    status: 'pending'
  });

  // تفريغ السلة
  await Cart.findOneAndDelete({ user: userId });

  res.status(201).json(order);
};

// عرض طلباتي
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product');
  res.json(orders);
};

// عرض كل الطلبات (لـ admin)
const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('items.product');
  res.json(orders);
};

// تحديث حالة الطلب (admin)
const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('items.product');
  if (!order) return res.status(404).json({ message: 'Order not found' });

  res.json(order);
};

// تحديث حالة الدفع
const payOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  order.isPaid = true;
  order.paidAt = new Date();

  order.paymentResult = {
    id: req.body.id || 'MOCK123456',
    status: req.body.status || 'COMPLETED',
    update_time: new Date().toISOString(),
    email_address: req.body.email_address || req.user.email
  };

  const updatedOrder = await order.save();
  res.json(updatedOrder);
};


module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  payOrder
};
