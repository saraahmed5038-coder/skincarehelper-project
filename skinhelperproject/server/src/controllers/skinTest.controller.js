const SkinTest = require('../models/SkinTest');
const User = require('../models/User');

const questions = [
  { id: 1, question: "How does your skin feel 2 hours after washing it?", options: ["Oily everywhere", "Oily on T-zone", "Normal", "Dry and tight", "Red and irritated"] },
  { id: 2, question: "How often do you experience breakouts?", options: ["Frequently", "Sometimes", "Rarely", "Never"] },
  { id: 3, question: "What are your primary skin concerns?", options: ["Acne", "Aging", "Dryness", "Redness", "Uneven tone", "Pores"] }
];

exports.getQuestions = (req, res) => {
  res.json(questions);
};

exports.submitTest = async (req, res) => {
  try {
    const { answers, skinConcerns } = req.body;
    
    // Simple rule-based skin type detection for MVP
    let oilyCount = 0;
    let dryCount = 0;
    let sensitiveCount = 0;

    answers.forEach(a => {
      if (a.answer.includes('Oily')) oilyCount++;
      if (a.answer.includes('Dry')) dryCount++;
      if (a.answer.includes('irritated') || a.answer.includes('Redness')) sensitiveCount++;
    });

    let detectedSkinType = 'normal';
    if (oilyCount > dryCount) detectedSkinType = 'oily';
    if (dryCount > oilyCount) detectedSkinType = 'dry';
    if (oilyCount > 0 && dryCount > 0) detectedSkinType = 'combination';
    if (sensitiveCount > 0) detectedSkinType = 'sensitive';

    const healthScore = Math.floor(Math.random() * 40) + 60; // Mock 60-100 score

    const testResult = await SkinTest.create({
      userId: req.user._id,
      answers,
      skinType: detectedSkinType,
      skinConcerns,
      healthScore
    });

    await User.findByIdAndUpdate(req.user._id, { skinType: detectedSkinType });

    res.status(201).json(testResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLatestResult = async (req, res) => {
  try {
    const result = await SkinTest.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
    if (!result) return res.status(404).json({ message: 'No test found' });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
