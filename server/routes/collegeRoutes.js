const express = require('express');
const College = require('../models/College');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const colleges = await College.find().sort({ id: 1 });
    return res.json(colleges);
  } catch (error) {
    console.error('Error fetching colleges:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch colleges' });
  }
});

module.exports = router;
