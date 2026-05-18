const express = require('express');
const router = express.Router();
const { getBudget, setBudget, updateBudget, resetBudget } = require('../controllers/budget.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);
router.get('/', getBudget);
router.post('/', setBudget);
router.put('/', updateBudget);
router.delete('/', resetBudget);

module.exports = router;
