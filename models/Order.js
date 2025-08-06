const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  items: [orderItemSchema],

  totalPrice: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ['pending', 'paid', 'shipped', 'completed'],
    default: 'pending'
  },

  paymentMethod: {
    type: String,
    default: 'cash'
  },

  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String
  },

  isPaid: {
    type: Boolean,
    default: false
  },

  paidAt: {
    type: Date
  }

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
