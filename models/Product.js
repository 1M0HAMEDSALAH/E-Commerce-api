const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  image: { type: String, required: true },


  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  reviews: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      rating: { type: Number, required: true },
      comment: { type: String }
    }
  ],
  numReviews: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },

}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
