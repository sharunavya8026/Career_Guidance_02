const express = require('express');
const router = express.Router();

const scholarships = [
  { id: 1, name: 'National Scholarship', eligibility: 'Merit-based', lastDate: '30 Aug 2026', requiredDocuments: ['Aadhaar', 'Income Certificate'], officialWebsite: 'https://example.org' },
  { id: 2, name: 'Minority Welfare Scholarship', eligibility: 'Minority students', lastDate: '15 Sep 2026', requiredDocuments: ['Marksheet', 'Caste Certificate'], officialWebsite: 'https://example.org' },
];

router.get('/', (req, res) => res.json(scholarships));
module.exports = router;
