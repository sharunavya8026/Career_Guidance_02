const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/career-advisor', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get('/', (req, res) => res.json({ message: 'Career Advisor API is running' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/recommendations', require('./routes/recommendationRoutes'));
app.use('/api/colleges', require('./routes/collegeRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/scholarships', require('./routes/scholarshipRoutes'));
app.use('/api/news', require('./routes/newsRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

module.exports = app;
