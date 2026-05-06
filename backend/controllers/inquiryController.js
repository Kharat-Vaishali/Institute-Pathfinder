const Inquiry = require("../models/inquiryModel");
const Student = require("../models/Student");
const Installment = require("../models/installmentModel");

// GET all inquiries
exports.getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      converted: false
    }).sort({ createdAt: -1 });

    res.json(inquiries);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};




exports.createInquiry = async (req, res) => {
  try {
    const { email } = req.body;

   
    const existingInquiry = await Inquiry.findOne({ email, converted: false });

    if (existingInquiry) {
      return res.status(400).json({
        message: "You have already registered. Please wait for approval."
      });
    }

    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        message: "You are already approved. Please login."
      });
    }
  

    const inquiry = new Inquiry(req.body);
    const saved = await inquiry.save();

    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
};


// CONVERT inquiry → student
exports.convertInquiry = async (req, res) => {
  try {
    const {
      course,
      joinDate,
      convertedBy
    } = req.body;

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        message: "Inquiry not found"
      });
    }

    // create student
    const student = new Student({
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      course,
      status: "Training",
      joinDate
    });

    
await student.save();

const courseFees = {
  "Full Stack": 50000,
  "Data Science": 60000,
  "DevOps": 45000,
  "Digital Marketing": 35000,
  "Cloud": 40000,
  "Cyber Security": 55000
};

const totalFee = courseFees[course] || 30000;

await Installment.create({
  studentId: student._id,
  studentName: student.name,
  amount: totalFee,
  dueDate: joinDate,
  status: "Pending",
  description: `Auto-created from inquiry conversion`
});

// mark inquiry converted
inquiry.converted = true;
inquiry.convertedBy = convertedBy || "";
inquiry.convertedAt = new Date()
  .toISOString()
  .split("T")[0];

    await inquiry.save();

    res.json({
      message: "Inquiry converted successfully",
      student
    });

  } catch (err) {
     console.log("Convert Inquiry Error:", err);
    res.status(500).json({
      message: err.message
    });
  }
};


// DELETE inquiry
exports.deleteInquiry = async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);

    res.json({
      message: "Inquiry deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};