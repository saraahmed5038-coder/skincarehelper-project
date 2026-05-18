const Routine = require('../models/Routine');

exports.getRoutines = async (req, res) => {
  try {
    const routines = await Routine.find({ userId: req.user._id }).populate('steps.productId');
    res.json(routines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createRoutine = async (req, res) => {
  try {
    const { name, type, steps } = req.body;
    const routine = await Routine.create({
      userId: req.user._id,
      name,
      type,
      steps
    });
    res.status(201).json(routine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRoutine = async (req, res) => {
  try {
    const routine = await Routine.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    );
    if (!routine) return res.status(404).json({ message: 'Routine not found' });
    res.json(routine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRoutine = async (req, res) => {
  try {
    const routine = await Routine.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!routine) return res.status(404).json({ message: 'Routine not found' });
    res.json({ message: 'Routine deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
