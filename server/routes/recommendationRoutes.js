const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { aptitudeScore, interests, skills, marks } = req.body;

  let bestStream = 'Science';
  if (aptitudeScore < 4) bestStream = 'Arts';
  else if (aptitudeScore < 7) bestStream = 'Commerce';

  const recommendation = {
    bestStream,
    bestDegreeCourse: bestStream === 'Science' ? 'Computer Science' : bestStream === 'Commerce' ? 'Business Administration' : 'Fine Arts',
    careerPath: 'Career guidance based on aptitude and interest',
    governmentJobs: ['SSC', 'Bank PO', 'State PSC'],
    privateJobs: ['Software Engineer', 'Marketing Executive', 'Data Analyst'],
    higherEducation: ['MBA', 'M.Tech', 'Masters in Design'],
    certifications: ['Google Data Analytics', 'AWS Cloud Practitioner'],
    explanation: `Recommended stream: ${bestStream} because of aptitude score ${aptitudeScore}, marks ${marks}, interests ${interests.join(', ')}, and skills ${skills.join(', ')}`,
  };

  res.json(recommendation);
});

module.exports = router;
