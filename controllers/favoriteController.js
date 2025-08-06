const Favorite = require('../models/Favorite');

const toggleFavorite = async (req, res) => {
  const { productId } = req.body;
  const existing = await Favorite.findOne({ user: req.user._id, product: productId });

  if (existing) {
    await existing.remove();
    return res.json({ message: 'Removed from favorites' });
  }

  const favorite = new Favorite({
    user: req.user._id,
    product: productId
  });

  await favorite.save();
  res.status(201).json({ message: 'Added to favorites' });
};

const getFavorites = async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id }).populate('product');
  res.json(favorites);
};
