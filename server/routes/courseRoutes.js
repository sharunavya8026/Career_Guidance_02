const express = require('express');
const router = express.Router();

const courses = [
  { id: 1, name: 'Computer Science', eligibility: '10+2 with Math', duration: '4 years', subjects: ['Programming', 'Algorithms'], careerOpportunities: ['Software Engineer', 'Data Scientist'], averageSalary: '₹6-12 LPA', futureScope: 'High' },
  { id: 2, name: 'Business Administration', eligibility: '10+2', duration: '3 years', subjects: ['Marketing', 'Finance'], careerOpportunities: ['Manager', 'Analyst'], averageSalary: '₹4-8 LPA', futureScope: 'High' },
];

router.get('/', (req, res) => res.json(courses));
module.exports = router;
