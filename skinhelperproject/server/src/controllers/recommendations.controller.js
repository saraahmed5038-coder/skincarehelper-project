const { getRecommendations } = require('../services/skinAI.service');
const Budget = require('../models/Budget');

exports.getRecommendationData = async (req, res) => {
  try {
    const skinType = req.user.skinType || 'normal';
    
    const budget = await Budget.findOne({ userId: req.user._id });
    
    // We'd pass weather from client or fetch here. 
    // Client could pass lat/lon in query
    const weather = {
      temp: req.query.temp ? Number(req.query.temp) : 20,
      humidity: req.query.humidity ? Number(req.query.humidity) : 50,
      uvIndex: req.query.uvIndex ? Number(req.query.uvIndex) : 4
    };

    const input = {
      skinType,
      budget,
      weather,
      skinConcerns: []
    };

    const recommendations = await getRecommendations(input);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
