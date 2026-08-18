const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  courses: { type: [String], default: [] },
  facilities: { type: [String], default: [] },
  email: { type: String, required: true },
  category: { type: String, required: true },
}, {
  timestamps: true,
});

module.exports = mongoose.model('College', collegeSchema);
