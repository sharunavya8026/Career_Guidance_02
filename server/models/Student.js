const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: Number,
  gender: String,
  classLevel: String,
  marks: Number,
  interests: [String],
  skills: [String],
  preferredSubjects: [String],
  careerGoals: [String],
  location: String,
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
