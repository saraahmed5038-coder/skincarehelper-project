const express = require('express');
const router = express.Router();
const { logSkin, getSkinLogs, logLifestyle, getLifestyleLogs, getReport } = require('../controllers/progress.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);
router.post('/skin-log', logSkin);
router.get('/skin-log', getSkinLogs);
router.post('/lifestyle-log', logLifestyle);
router.get('/lifestyle-log', getLifestyleLogs);
router.get('/report', getReport);

module.exports = router;
