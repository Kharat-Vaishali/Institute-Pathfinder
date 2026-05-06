const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  studentName: {
    type: String,
    required: true,
    trim: true,
  },
  companyName: {
    type: String,
    required: true,
    trim: true,
  },
  appliedDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["Applied", "Interview", "Selected", "Placed"],
    default: "Applied",
  },
  
   salary: {
    type: String,
     default: ""
  }
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);