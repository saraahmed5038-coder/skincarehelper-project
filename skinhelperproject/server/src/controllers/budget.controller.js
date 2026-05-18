const Budget = require('../models/Budget');

exports.getBudget = async (req, res) => {
  try {
    let budget = await Budget.findOne({ userId: req.user._id });
    if (!budget) {
      budget = await Budget.create({ userId: req.user._id, amount: 0 });
    }
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.setBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, upsert: true }
    );
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true }
    );
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id },
      { spent: 0 },
      { new: true }
    );
    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
