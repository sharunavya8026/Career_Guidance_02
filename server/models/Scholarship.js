const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true
    },

    eligibility: {
      type: String,
      required: true
    },

    lastDate: {
      type: String,
      required: true
    },

    documents: {
      type: [String],
      default: []
    },

    officialWebsite: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Scholarship', scholarshipSchema);