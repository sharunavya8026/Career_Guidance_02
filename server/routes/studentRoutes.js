const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const Student = require('../models/Student');

const router = express.Router();

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password');
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.user.id, req.body, { new: true }).select('-password');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
