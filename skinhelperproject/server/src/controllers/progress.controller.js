const SkinLog = require('../models/SkinLog');
const LifestyleLog = require('../models/LifestyleLog');

exports.logSkin = async (req, res) => {
  try {
    const log = await SkinLog.create({ ...req.body, userId: req.user._id });
    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSkinLogs = async (req, res) => {
  try {
    const logs = await SkinLog.find({ userId: req.user._id }).populate('productsUsed.productId').sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.logLifestyle = async (req, res) => {
  try {
    const log = await LifestyleLog.create({ ...req.body, userId: req.user._id });
    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLifestyleLogs = async (req, res) => {
  try {
    const logs = await LifestyleLog.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const skinLogs = await SkinLog.find({ userId: req.user._id }).sort({ date: -1 }).limit(30);
    const lifestyleLogs = await LifestyleLog.find({ userId: req.user._id }).sort({ date: -1 }).limit(30);
    
    // Simple report for MVP
    res.json({
      skinLogsCount: skinLogs.length,
      lifestyleLogsCount: lifestyleLogs.length,
      trend: "Your skin is generally improving. Keep up with hydration!"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
