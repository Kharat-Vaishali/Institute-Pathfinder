

const Installment = require("../models/installmentModel");


// GET ALL
exports.getInstallments = async (req, res) => {
  try {
    const data = await Installment.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ADD
exports.createInstallment = async (req, res) => {
  try {
    const { studentId, studentName, amount, dueDate, description } = req.body;

    if (!studentId || !amount || !dueDate) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const newInst = new Installment({
      studentId,
      studentName,
      amount,
      dueDate,
      description,
    });

    const saved = await newInst.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// UPDATE (EDIT)
exports.updateInstallment = async (req, res) => {
  try {
    const inst = await Installment.findById(req.params.id);

    if (!inst) return res.status(404).json({ message: "Not found" });

    if (inst.status === "Paid") {
      return res.status(400).json({ message: "Cannot edit paid installment" });
    }

    const { amount, dueDate, description } = req.body;

    if (amount !== undefined) inst.amount = amount;
    if (dueDate) inst.dueDate = dueDate;
    if (description !== undefined) inst.description = description;

    const updated = await inst.save();
    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// DELETE
exports.deleteInstallment = async (req, res) => {
  try {
    const inst = await Installment.findById(req.params.id);

    if (!inst) return res.status(404).json({ message: "Not found" });

    if (inst.status === "Paid") {
      return res.status(400).json({ message: "Cannot delete paid installment" });
    }

    await inst.deleteOne();
    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// MARK AS PAID
exports.markAsPaid = async (req, res) => {
  try {
    const inst = await Installment.findById(req.params.id);

    if (!inst) return res.status(404).json({ message: "Not found" });

    if (inst.status === "Paid") {
      return res.status(400).json({ message: "Already paid" });
    }

    const { paymentMethod, paymentRef } = req.body;

    inst.status = "Paid";
    inst.paidDate = new Date().toISOString().split("T")[0];
    inst.paymentMethod = paymentMethod;
    inst.paymentRef = paymentRef;

    const updated = await inst.save();

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};