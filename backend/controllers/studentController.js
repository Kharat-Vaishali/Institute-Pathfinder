

const Student = require("../models/Student");
const Installment = require("../models/installmentModel");

// GET all students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE student + auto create installments
const createStudent = async (req, res) => {
  try {
    // Save student first
    const student = new Student(req.body);
    const savedStudent = await student.save();

    // Default installment setup
   const courseFees = {
  "Full Stack": 50000,
  "Data Science": 60000,
  "DevOps": 45000,
  "Digital Marketing": 35000,
  "Cloud": 40000,
  "Cyber Security": 55000
};

const totalFee = courseFees[savedStudent.course] || 30000; // default total fee
    const installmentCount = 3; // total installments
    const installmentAmount = Math.floor(totalFee / installmentCount);

    const today = new Date();

    const installments = Array.from(
      { length: installmentCount },
      (_, index) => {
        const dueDate = new Date(today);
        dueDate.setMonth(today.getMonth() + index);

        return {
          studentId: savedStudent._id,
          studentName: savedStudent.name,
          amount:
            index === installmentCount - 1
              ? totalFee - installmentAmount * (installmentCount - 1)
              : installmentAmount,
          dueDate: dueDate.toISOString().slice(0, 10),
          status: "Pending",
          description: `Installment ${index + 1} of ${installmentCount}`,
        };
      }
    );

    // Save installments
    try {
      await Installment.insertMany(installments);
      console.log("Installments created successfully");
    } catch (err) {
      console.log("Installment error:", err);
    }

    res.status(201).json({
      message: "Student created and installments added successfully",
      student: savedStudent,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE student
const updateStudent = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE student
const deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
};