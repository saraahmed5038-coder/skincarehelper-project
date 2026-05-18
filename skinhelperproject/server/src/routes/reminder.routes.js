const express = require('express');
const router = express.Router();
const { getReminders, createReminder, updateReminder, deleteReminder, completeReminder } = require('../controllers/reminder.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);
router.get('/', getReminders);
router.post('/', createReminder);
router.put('/:id', updateReminder);
router.delete('/:id', deleteReminder);
router.patch('/:id/complete', completeReminder);

module.exports = router;
