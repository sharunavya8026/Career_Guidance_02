const express = require('express');
const Scholarship = require('../models/Scholarship');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch scholarships'
    });
  }
});

module.exports = router;