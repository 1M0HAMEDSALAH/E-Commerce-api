const express = require('express');
const upload = require('../middlewares/upload');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, upload.single('image'), (req, res) => {
  res.status(200).json({ imagePath: `/uploads/${req.file.filename}` });
});

module.exports = router;
