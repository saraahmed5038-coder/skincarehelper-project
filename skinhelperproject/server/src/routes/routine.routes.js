const express = require('express');
const router = express.Router();
const { getRoutines, createRoutine, updateRoutine, deleteRoutine } = require('../controllers/routine.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);
router.get('/', getRoutines);
router.post('/', createRoutine);
router.put('/:id', updateRoutine);
router.delete('/:id', deleteRoutine);

module.exports = router;
