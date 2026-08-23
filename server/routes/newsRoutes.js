const express = require('express');
const News = require('../models/News');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch educational news',
    });
  }
});

module.exports = router;
