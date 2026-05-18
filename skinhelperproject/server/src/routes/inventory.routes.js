const express = require('express');
const router = express.Router();
const { getInventory, addInventory, updateInventory, deleteInventory } = require('../controllers/inventory.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);
router.get('/', getInventory);
router.post('/', addInventory);
router.put('/:id', updateInventory);
router.delete('/:id', deleteInventory);

module.exports = router;
