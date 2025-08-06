const Category = require('../models/Category');

const createCategory = async (req, res) => {
  const { name } = req.body;
  const exists = await Category.findOne({ name });
  if (exists) return res.status(400).json({ message: 'Category already exists' });

  const category = await Category.create({ name });
  res.status(201).json(category);
};

const getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

module.exports = {
  createCategory,
  getCategories
};
