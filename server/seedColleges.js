const dotenv = require('dotenv');
const connectDB = require('./config/db');
const College = require('./models/College');

dotenv.config();

const colleges = [
  {
    id: 1,
    name: 'Presidency College, Chennai',
    address: 'Kamarajar Salai, Chepauk, Chennai – 600005',
    courses: ['B.A', 'B.Sc', 'B.Com', 'M.A', 'M.Sc', 'Ph.D'],
    facilities: ['Library', 'Hostel', 'Laboratories', 'Sports Complex', 'Wi-Fi'],
    email: 'principal_1321@unom.ac.in',
    category: 'Arts & Science',
  },
  {
    id: 2,
    name: "Queen Mary's College",
    address: 'Dr. Radha Krishnan Salai, Mylapore, Chennai – 600004',
    courses: ['B.A', 'B.Sc', 'B.Com', 'M.A', 'M.Sc', 'Ph.D'],
    facilities: ['Library', 'Hostel', 'Sports', 'Auditorium', 'Wi-Fi'],
    email: 'principal@qmc.edu.in',
    category: 'Arts & Science',
  },
  {
    id: 3,
    name: 'Quaid-E-Millath Government College for Women',
    address: 'Binny Road, Anna Salai, Chennai – 600002',
    courses: ['B.A', 'B.Sc', 'B.Com', 'BCA', 'M.A', 'M.Sc', 'M.Com'],
    facilities: ['Library', 'Hostel', 'Computer Lab', 'Sports Complex'],
    email: 'principal_1337@unom.ac.in',
    category: 'Arts & Science',
  },
  {
    id: 4,
    name: "Bharathi Women's College",
    address: 'Broadway, Chennai – 600001',
    courses: ['B.A', 'B.Sc', 'B.Com', 'M.A', 'M.Sc', 'M.Com'],
    facilities: ['Library', 'Hostel', 'Computer Centre', 'Sports'],
    email: 'principal@bharathiwomenscollege.edu.in',
    category: 'Arts & Science',
  },
  {
    id: 5,
    name: 'Government Arts College, Nandanam',
    address: 'Anna Salai, Nandanam, Chennai – 600035',
    courses: ['B.A', 'B.Sc', 'B.Com', 'BBA', 'M.A', 'M.Com'],
    facilities: ['Library', 'Hostel', 'Computer Lab', 'Sports Ground'],
    email: 'gacnandanam@gmail.com',
    category: 'Arts & Science',
  },
  {
    id: 6,
    name: 'Dr. Ambedkar Government Arts College',
    address: 'Vyasarpadi, Chennai – 600039',
    courses: ['B.A', 'B.Sc', 'B.Com', 'BBA', 'M.A', 'M.Com'],
    facilities: ['Library', 'Computer Lab', 'NCC', 'Sports'],
    email: 'office@dagac.edu.in',
    category: 'Arts & Science',
  },
  {
    id: 7,
    name: 'Government Kilpauk Medical College',
    address: 'Kilpauk, Chennai – 600010',
    courses: ['MBBS', 'MD', 'MS', 'Allied Health Sciences'],
    facilities: ['Teaching Hospital', 'Hostel', 'Medical Library', 'Research Labs'],
    email: 'dean@gkmc.edu.in',
    category: 'Medical',
  },
  {
    id: 8,
    name: 'Madras Medical College',
    address: 'Park Town, Chennai – 600003',
    courses: ['MBBS', 'MD', 'MS', 'Nursing', 'Allied Health Sciences'],
    facilities: ['Hospital', 'Library', 'Hostel', 'Research Centre'],
    email: 'dean@mmc.ac.in',
    category: 'Medical',
  },
  {
    id: 9,
    name: 'Government Stanley Medical College',
    address: 'Royapuram, Chennai – 600001',
    courses: ['MBBS', 'MD', 'MS', 'Super Speciality Courses'],
    facilities: ['Hospital', 'Hostel', 'Library', 'Research Labs'],
    email: 'dean@stanleymedicalcollege.ac.in',
    category: 'Medical',
  },
  {
    id: 10,
    name: 'Tamil Nadu Government Dental College',
    address: 'Park Town, Chennai – 600003',
    courses: ['BDS', 'MDS'],
    facilities: ['Dental Hospital', 'Library', 'Hostel', 'Labs'],
    email: 'dean@tngdc.edu.in',
    category: 'Medical',
  },
  {
    id: 11,
    name: 'Government Siddha Medical College',
    address: 'Arumbakkam, Chennai – 600106',
    courses: ['BSMS', 'MD (Siddha)'],
    facilities: ['Siddha Hospital', 'Library', 'Hostel'],
    email: 'principal@gsmc.edu.in',
    category: 'Medical',
  },
  {
    id: 12,
    name: 'Government Yoga & Naturopathy Medical College',
    address: 'Arumbakkam, Chennai – 600106',
    courses: ['BNYS'],
    facilities: ['Hospital', 'Hostel', 'Library'],
    email: 'principal@gynmc.edu.in',
    category: 'Medical',
  },
  {
    id: 13,
    name: 'Government Institute of Rehabilitation Medicine',
    address: 'K.K. Nagar, Chennai – 600078',
    courses: ['Physiotherapy', 'Rehabilitation Sciences'],
    facilities: ['Hospital', 'Research Labs', 'Library'],
    email: 'info@girm.edu.in',
    category: 'Medical',
  },
  {
    id: 14,
    name: 'Government College of Fine Arts',
    address: 'Periamet, Chennai – 600003',
    courses: ['Painting', 'Sculpture', 'Visual Communication', 'Design'],
    facilities: ['Art Studios', 'Library', 'Exhibition Hall'],
    email: 'principal@gcfachennai.edu.in',
    category: 'Arts & Science',
  },
  {
    id: 15,
    name: 'Alagappa College of Technology',
    address: 'Anna University Campus, Guindy, Chennai – 600025',
    courses: ['Chemical Engineering', 'Textile Technology', 'Leather Technology'],
    facilities: ['Research Labs', 'Hostel', 'Central Library'],
    email: 'act@annauniv.edu.in',
    category: 'Engineering',
  },
  {
    id: 16,
    name: 'Central Polytechnic College',
    address: 'CIT Campus, Taramani, Chennai – 600113',
    courses: ['Civil', 'Mechanical', 'Electrical', 'Electronics', 'Computer Engineering'],
    facilities: ['Workshops', 'Library', 'Hostel'],
    email: 'principal@cpc.edu.in',
    category: 'Polytechnic',
  },
  {
    id: 17,
    name: 'Government College of Education',
    address: 'Saidapet, Chennai – 600015',
    courses: ['B.Ed', 'M.Ed'],
    facilities: ['Library', 'ICT Lab', 'Hostel'],
    email: 'principal@gcechennai.edu.in',
    category: 'Education',
  },
  {
    id: 18,
    name: 'Lady Willingdon Institute of Advanced Study in Education',
    address: 'Triplicane, Chennai – 600005',
    courses: ['B.Ed', 'M.Ed'],
    facilities: ['Library', 'Hostel', 'Smart Classroom'],
    email: 'principal@lwiae.edu.in',
    category: 'Education',
  },
  {
    id: 19,
    name: 'Tamil Nadu Dr. M.G.R Medical University',
    address: 'Guindy, Chennai – 600032',
    courses: ['Medical', 'Dental', 'Nursing', 'Allied Health'],
    facilities: ['Research Centre', 'Digital Library'],
    email: 'registrar@tnmgrmu.ac.in',
    category: 'Medical',
  },
  {
    id: 20,
    name: 'Tamil Nadu Open University',
    address: 'Saidapet, Chennai – 600015',
    courses: ['UG', 'PG', 'Diploma', 'Certificate'],
    facilities: ['Digital Learning Centre', 'Library'],
    email: 'info@tnou.ac.in',
    category: 'Education',
  },
  {
    id: 21,
    name: 'Institute of Printing Technology',
    address: 'Taramani, Chennai – 600113',
    courses: ['Printing Technology'],
    facilities: ['Printing Labs', 'Workshops'],
    email: 'principal@ipt.edu.in',
    category: 'Polytechnic',
  },
  {
    id: 22,
    name: 'Institute of Leather Technology',
    address: 'Taramani, Chennai – 600113',
    courses: ['Leather Technology'],
    facilities: ['Laboratories', 'Library'],
    email: 'principal@ilt.edu.in',
    category: 'Polytechnic',
  },
  {
    id: 23,
    name: 'Institute of Chemical Technology',
    address: 'Taramani, Chennai – 600113',
    courses: ['Chemical Technology'],
    facilities: ['Research Labs', 'Seminar Hall'],
    email: 'info@ictchennai.edu.in',
    category: 'Engineering',
  },
  {
    id: 24,
    name: 'Institute of Textile Technology',
    address: 'Taramani, Chennai – 600113',
    courses: ['Textile Technology'],
    facilities: ['Textile Labs', 'Workshops'],
    email: 'principal@itt.edu.in',
    category: 'Polytechnic',
  },
  {
    id: 25,
    name: 'Government Technical Training Centre',
    address: 'Guindy, Chennai – 600032',
    courses: ['Mechanical', 'Electrical', 'Tool Engineering'],
    facilities: ['Training Workshops', 'Library', 'Placement Cell'],
    email: 'principal@gttcchennai.edu.in',
    category: 'Polytechnic',
  },
];

const run = async () => {
  await connectDB();

  try {
    for (const college of colleges) {
      await College.updateOne({ id: college.id }, { $set: college }, { upsert: true });
    }
    console.log(`Seeded ${colleges.length} colleges to MongoDB.`);
  } catch (error) {
    console.error('Error seeding colleges:', error);
  } finally {
    process.exit(0);
  }
};

run();
