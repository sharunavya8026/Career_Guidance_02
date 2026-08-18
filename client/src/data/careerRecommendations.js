// Career Recommendations Engine
// Maps category scores to personalized recommendations

export const careerRecommendations = {
  technical: {
    stream: "Computer Science",
    degrees: [
      "B.Tech Computer Science",
      "B.Tech Information Technology",
      "BCA",
      "B.Sc Computer Science"
    ],
    careers: [
      "Software Engineer",
      "AI Engineer",
      "Data Scientist",
      "Cyber Security Analyst",
      "Cloud Engineer"
    ]
  },
  logical: {
    stream: "Science",
    degrees: [
      "B.Sc Mathematics",
      "B.Sc Physics",
      "B.Tech Engineering",
      "Statistics"
    ],
    careers: [
      "Data Analyst",
      "Research Scientist",
      "Civil Engineer",
      "Mechanical Engineer",
      "Statistician"
    ]
  },
  creativity: {
    stream: "Arts & Design",
    degrees: [
      "B.Des",
      "BFA",
      "Visual Communication",
      "Animation & Multimedia"
    ],
    careers: [
      "UI/UX Designer",
      "Graphic Designer",
      "Animator",
      "Interior Designer",
      "Fashion Designer"
    ]
  },
  communication: {
    stream: "Commerce / Management",
    degrees: [
      "BBA",
      "B.Com",
      "MBA",
      "BA Public Administration"
    ],
    careers: [
      "Business Manager",
      "HR Manager",
      "Marketing Executive",
      "Sales Manager",
      "Entrepreneur"
    ]
  },
  personality: {
    stream: "Humanities / Social Sciences",
    degrees: [
      "BA Psychology",
      "BA Sociology",
      "BSW",
      "BA English"
    ],
    careers: [
      "Psychologist",
      "Teacher",
      "Social Worker",
      "Counselor",
      "Civil Services"
    ]
  }
};

// Get recommendation based on highest category
export const getRecommendationByCategory = (category) => {
  const categoryMap = {
    'Technical Interest': 'technical',
    'Logical Reasoning': 'logical',
    'Creativity': 'creativity',
    'Communication & Leadership': 'communication',
    'Personality': 'personality'
  };

  const key = categoryMap[category];
  return careerRecommendations[key] || careerRecommendations.technical;
};

// Find the category with highest score
export const getHighestCategory = (categoryScores) => {
  let highest = {
    category: 'Technical Interest',
    score: 0
  };

  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score > highest.score) {
      highest.category = category;
      highest.score = score;
    }
  });

  return highest;
};

// Convert category scores to percentages
export const getCategoryPercentages = (categoryScores, maxScorePerCategory = 100) => {
  const percentages = {};
  Object.entries(categoryScores).forEach(([category, score]) => {
    percentages[category] = Math.round((score / maxScorePerCategory) * 100);
  });
  return percentages;
};
