const express = require('express');
const { toggleFavorite, getFavorites } = require('../controllers/favoriteController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, toggleFavorite);
router.get('/', authMiddleware, getFavorites);

module.exports = router;
