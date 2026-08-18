const express = require('express');
const router = express.Router();

router.get('/analytics', (req, res) => res.json({ students: 120, colleges: 40, courses: 15, scholarships: 8 }));
module.exports = router;
