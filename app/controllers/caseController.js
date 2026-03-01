const Case = require("../models/Case");

exports.createCase = async (req, res) => {
  try {
    const newCase = await Case.create(req.body);
    res.status(201).json(newCase);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getCases = async (req, res) => {
  const cases = await Case.find()
    .populate("customer_id")
    .populate("assigned_to");

  res.json(cases);
};

exports.updateCase = async (req, res) => {
  const updated = await Case.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};