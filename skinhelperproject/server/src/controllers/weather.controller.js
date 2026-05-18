const { getWeather } = require('../services/weather.service');

exports.getCurrentWeather = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const weatherData = await getWeather(lat, lon);
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
