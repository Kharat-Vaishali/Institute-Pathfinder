const mongoose = require('mongoose')

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    industry: {
      type: String,
      required: true
    },
    domain: {
      type: [String],
      default: []
    },
    location: {
      type: String,
      required: true
    },
    positions: {
      type: Number,
      required: true,
      min: 0
    },
    salary: {
      type: String,
      required: true
    },
    addedDate: {
      type: String, // keeping string because frontend expects it
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Company', companySchema)
