const dotenv = require('dotenv');
const connectDB = require('./config/db');
const News = require('./models/News');

dotenv.config();

const news = [
  {
    id: 1,
    category: 'UGC',
    title: 'UGC Latest Higher Education Updates',
    description: 'Get the latest notifications and announcements related to higher education, universities and academic programmes.',
    date: 'August 2026',
    source: 'University Grants Commission',
    link: 'https://www.ugc.gov.in/',
  },
  {
    id: 2,
    category: 'SCHOLARSHIP',
    title: 'National Scholarship Updates',
    description: 'Check scholarship opportunities, eligibility information and important scholarship announcements for students.',
    date: 'August 2026',
    source: 'National Scholarship Portal',
    link: 'https://scholarships.gov.in/',
  },
  {
    id: 3,
    category: 'EXAMINATION',
    title: 'NTA Examination Updates',
    description: 'Find examination notifications, answer keys, results and other important updates released by the National Testing Agency.',
    date: 'August 2026',
    source: 'National Testing Agency',
    link: 'https://www.nta.ac.in/',
  },
  {
    id: 4,
    category: 'ADMISSION',
    title: 'College Admission Updates',
    description: 'Stay informed about college admissions, entrance examinations and higher education application announcements.',
    date: 'August 2026',
    source: 'Ministry of Education',
    link: 'https://www.education.gov.in/',
  },
  {
    id: 5,
    category: 'ONLINE LEARNING',
    title: 'SWAYAM Online Courses',
    description: 'Explore online courses and learning opportunities from universities and institutions through the SWAYAM platform.',
    date: '2026',
    source: 'SWAYAM',
    link: 'https://swayam.gov.in/',
  },
  {
    id: 6,
    category: 'EDUCATION',
    title: 'Government Education Notifications',
    description: 'Check important government education schemes, announcements and student-related opportunities.',
    date: 'August 2026',
    source: 'Ministry of Education',
    link: 'https://www.education.gov.in/',
  },
  {
    id: 7,
    category: 'ENTRANCE EXAM',
    title: 'Entrance Examination Notifications',
    description: 'Students can check the latest entrance examination announcements and registration information.',
    date: 'August 2026',
    source: 'National Testing Agency',
    link: 'https://www.nta.ac.in/',
  },
  {
    id: 8,
    category: 'STUDENT OPPORTUNITY',
    title: 'Scholarship and Fellowship Opportunities',
    description: 'Explore scholarship and fellowship opportunities available for school, college and postgraduate students.',
    date: 'August 2026',
    source: 'UGC',
    link: 'https://www.ugc.gov.in/',
  },
];

const run = async () => {
  await connectDB();

  try {
    for (const item of news) {
      await News.updateOne({ id: item.id }, { $set: item }, { upsert: true });
    }
    console.log(`Seeded ${news.length} news articles to MongoDB.`);
  } catch (error) {
    console.error('Error seeding news:', error);
  } finally {
    process.exit(0);
  }
};

run();
