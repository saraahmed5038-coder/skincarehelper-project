const express = require('express');
const router = express.Router();
const { getCurrentWeather } = require('../controllers/weather.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/current', protect, getCurrentWeather);

module.exports = router;
