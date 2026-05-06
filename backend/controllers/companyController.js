const Company = require("../models/companyModel");

// GET ALL
exports.getCompanies = async (req, res) => {
  try {
    const data = await Company.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
exports.createCompany = async (req, res) => {
  try {
    const { name, industry, domain, location, positions, salary, addedDate } = req.body;

    if (!name || !industry || !location || !salary) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const company = new Company({
      name,
      industry,
      domain,
      location,
      positions,
      salary,
      addedDate,
    });

    const saved = await company.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateCompany = async (req, res) => {
  try {
    const updated = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE 
exports.deleteCompany = async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: "Company deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};