const express = require('express');
const router = express.Router();
const { getRecommendationData } = require('../controllers/recommendations.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', protect, getRecommendationData);

module.exports = router;
