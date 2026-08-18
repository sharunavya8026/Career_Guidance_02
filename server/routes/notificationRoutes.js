const express = require('express');
const router = express.Router();

const notifications = [
  { id: 1, title: 'Admission Dates Released', type: 'Admission', date: '2026-08-01' },
  { id: 2, title: 'Scholarship Deadline', type: 'Scholarship', date: '2026-08-30' },
];

router.get('/', (req, res) => res.json(notifications));
module.exports = router;
