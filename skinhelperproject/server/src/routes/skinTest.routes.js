const express = require('express');
const router = express.Router();
const { getQuestions, submitTest, getLatestResult } = require('../controllers/skinTest.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/questions', getQuestions);
router.post('/submit', protect, submitTest);
router.get('/results', protect, getLatestResult);

module.exports = router;
