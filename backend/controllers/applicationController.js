const Application = require("../models/applicationModel");

// GET ALL
exports.getApplications = async (req, res) => {
  try {
    const data = await Application.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
exports.createApplication = async (req, res) => {
  try {
    const { studentId, studentName, companyName, appliedDate } = req.body;

    if (!studentId || !studentName || !companyName || !appliedDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const app = new Application({
      studentId,
      studentName,
      companyName,
      appliedDate,
    });

    const saved = await app.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE STATUS
exports.updateStatus = async (req, res) => {
  try {
    const { status, salary } = req.body;

    // ✅ validate only if status exists
    if (status && !["Applied", "Interview", "Selected", "Placed"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      {
        ...(status && { status }),
        ...(salary !== undefined && { salary })
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE 
exports.deleteApplication = async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};