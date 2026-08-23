const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Scholarship = require('./models/Scholarship');

dotenv.config();

const scholarships = [
  {
    id: 1,
    name: 'National Scholarship Portal (NSP)',
    eligibility: 'Students eligible under various Central and State Government scholarship schemes',
    lastDate: 'Check official portal',
    documents: [
      'Aadhaar',
      'Income Certificate',
      'Marksheet',
      'Bank Account Details'
    ],
    officialWebsite: 'https://scholarships.gov.in/'
  },

  {
    id: 2,
    name: 'Central Sector Scheme of Scholarship for College and University Students',
    eligibility: 'Meritorious college and university students who meet the scheme requirements',
    lastDate: 'Check official portal',
    documents: [
      'Marksheet',
      'Income Certificate',
      'Aadhaar',
      'Bank Account Details'
    ],
    officialWebsite: 'https://scholarships.gov.in/'
  },

  {
    id: 3,
    name: 'National Scholarship for Post Graduate Studies',
    eligibility: 'Students admitted to the first year of a regular full-time eligible PG degree programme',
    lastDate: 'Check official portal',
    documents: [
      'Degree Marksheet',
      'Admission Proof',
      'Aadhaar',
      'Bank Account Details'
    ],
    officialWebsite: 'https://www.ugc.gov.in/Scholarships/stu_Scholarship6'
  },

  {
    id: 4,
    name: 'P.G. Scholarship for University Rank Holders',
    eligibility: 'First and second rank holders at undergraduate level admitted to a regular PG course',
    lastDate: 'Check official portal',
    documents: [
      'UG Marksheet',
      'Rank Certificate',
      'PG Admission Proof',
      'Aadhaar'
    ],
    officialWebsite: 'https://www.ugc.gov.in/Scholarships/stu_Scholarship1'
  },

  {
    id: 5,
    name: 'P.G. Indira Gandhi Scholarship for Single Girl Child',
    eligibility: 'Single girl students admitted to the first year of a regular full-time Masters degree',
    lastDate: 'Check official portal',
    documents: [
      'Aadhaar',
      'UG Marksheet',
      'PG Admission Proof',
      'Bank Account Details'
    ],
    officialWebsite: 'https://www.ugc.gov.in/Scholarships/stu_Scholarship4'
  },

  {
    id: 6,
    name: 'P.G. Scholarship for GATE/GPAT Qualified Students',
    eligibility: 'GATE/GPAT qualified students pursuing eligible M.E., M.Tech or M.Pharm programmes',
    lastDate: 'Check official portal',
    documents: [
      'GATE/GPAT Scorecard',
      'Marksheet',
      'Admission Proof',
      'Aadhaar'
    ],
    officialWebsite: 'https://www.ugc.gov.in/Scholarships/stu_Scholarship2'
  },

  {
    id: 7,
    name: 'P.G. Scholarship for Professional Courses for SC/ST Candidates',
    eligibility: 'SC/ST students pursuing postgraduate professional courses in recognized institutions',
    lastDate: 'Check official portal',
    documents: [
      'Caste Certificate',
      'Marksheet',
      'Admission Proof',
      'Aadhaar',
      'Bank Account Details'
    ],
    officialWebsite: 'https://www.ugc.gov.in/Scholarships/stu_Scholarship3'
  },

  {
    id: 8,
    name: 'AICTE Pragati Scholarship for Girls',
    eligibility: 'Eligible girl students pursuing technical degree or diploma programmes in AICTE-approved institutions',
    lastDate: 'Check official portal',
    documents: [
      'Marksheet',
      'Income Certificate',
      'Admission Letter',
      'Aadhaar',
      'Bank Account Details'
    ],
    officialWebsite: 'https://www.aicte-india.org/'
  },

  {
    id: 9,
    name: 'AICTE Saksham Scholarship',
    eligibility: 'Eligible differently-abled students pursuing technical degree or diploma programmes',
    lastDate: 'Check official portal',
    documents: [
      'Disability Certificate',
      'Marksheet',
      'Income Certificate',
      'Admission Proof',
      'Aadhaar'
    ],
    officialWebsite: 'https://www.aicte-india.org/'
  },

  {
    id: 10,
    name: 'Ishan Uday Special Scholarship Scheme',
    eligibility: 'Eligible students from the North Eastern Region pursuing higher education',
    lastDate: 'Check official portal',
    documents: [
      'Marksheet',
      'Domicile Certificate',
      'Income Certificate',
      'Admission Proof',
      'Aadhaar'
    ],
    officialWebsite: 'https://scholarships.gov.in/'
  },
  {
  id: 11,
  name: 'EVR Nagammai Scholarship, Tamil Nadu',
  eligibility: 'Girl students pursuing postgraduate degree courses in Arts and Science in recognized colleges in Tamil Nadu',
  lastDate: 'Check official portal',
  documents: [
    'Marksheet',
    'Admission Proof',
    'Income Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://tndce.tn.gov.in/Home/scholarship'
},

{
  id: 12,
  name: 'Post-Matric Scholarship for BC, MBC and DNC Students',
  eligibility: 'BC, MBC and DNC students pursuing higher education in eligible courses and institutions',
  lastDate: 'Check official portal',
  documents: [
    'Community Certificate',
    'Marksheet',
    'Income Certificate',
    'Aadhaar',
    'UMIS ID',
    'Bank Account Details'
  ],
  officialWebsite: 'https://umis.tn.gov.in/'
},

{
  id: 13,
  name: 'Free Education Scheme for BC, MBC and DNC Students',
  eligibility: 'Eligible BC, MBC and DNC students pursuing degree, diploma or professional courses',
  lastDate: 'Check official portal',
  documents: [
    'Community Certificate',
    'Marksheet',
    'Income Certificate',
    'Admission Proof',
    'Aadhaar'
  ],
  officialWebsite: 'https://bcmbcmw.tn.gov.in/'
},

{
  id: 14,
  name: 'Post-Matric Scholarship for SC Students',
  eligibility: 'SC students pursuing studies beyond Class 10 in eligible institutions and courses',
  lastDate: 'Check official portal',
  documents: [
    'Community Certificate',
    'Marksheet',
    'Income Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://tnadwpoa.tn.gov.in/'
},

{
  id: 15,
  name: 'Post-Matric Scholarship for ST Students',
  eligibility: 'ST students pursuing higher education in eligible institutions and courses',
  lastDate: 'Check official portal',
  documents: [
    'Tribe Certificate',
    'Marksheet',
    'Income Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://tnadwpoa.tn.gov.in/'
},

{
  id: 16,
  name: 'Chief Minister Merit Award for SC/ST Students',
  eligibility: 'Meritorious SC, ST and eligible Adi Dravidar community students pursuing higher education',
  lastDate: 'Check official portal',
  documents: [
    'Community Certificate',
    'Class 12 Marksheet',
    'Admission Proof',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://tnadwpoa.tn.gov.in/'
},

{
  id: 17,
  name: 'Chief Minister Research Fellowship (CMRF)',
  eligibility: 'Eligible meritorious postgraduate students pursuing full-time Ph.D. research in Tamil Nadu',
  lastDate: 'Check official notification',
  documents: [
    'PG Marksheet',
    'PG Degree Certificate',
    'Research Admission Proof',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://trb.tn.gov.in/'
},

{
  id: 18,
  name: 'R.I.M.C. Dehradun Scholarship, Tamil Nadu',
  eligibility: 'Students from Tamil Nadu studying at Rashtriya Indian Military College, Dehradun',
  lastDate: 'Check official portal',
  documents: [
    'Admission Proof',
    'Marksheet',
    'Residence Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://tndce.tn.gov.in/Home/scholarship'
},

{
  id: 19,
  name: 'Scholarship for Differently Abled Students, Tamil Nadu',
  eligibility: 'Eligible differently abled students studying from school level through postgraduate and professional courses',
  lastDate: 'Check official portal',
  documents: [
    'Disability Certificate',
    'Marksheet',
    'Income Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://www.scd.tn.gov.in/'
},

{
  id: 20,
  name: 'Scholarship to Children of Differently Abled Persons, Tamil Nadu',
  eligibility: 'Students whose parent is a person with a disability and who are studying in eligible courses from higher secondary to postgraduate level',
  lastDate: 'Check official portal',
  documents: [
    'Parent Disability Certificate',
    'Student Marksheet',
    'Income Certificate',
    'Aadhaar',
    'Bank Account Details'
  ],
  officialWebsite: 'https://www.scd.tn.gov.in/'
}
];

const run = async () => {
  await connectDB();

  try {
    for (const scholarship of scholarships) {
      await Scholarship.updateOne(
        { id: scholarship.id },
        { $set: scholarship },
        { upsert: true }
      );
    }

    console.log(`Seeded ${scholarships.length} scholarships to MongoDB.`);
  } catch (error) {
    console.error('Error seeding scholarships:', error);
  } finally {
    process.exit(0);
  }
};

run();