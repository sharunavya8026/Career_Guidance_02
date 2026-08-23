const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    category: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    source: { type: String, required: true },
    link: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('News', newsSchema);
