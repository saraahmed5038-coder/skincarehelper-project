const mongoose = require('mongoose');

const lifestyleLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  sleepHours: { type: Number },
  stressLevel: { type: Number, min: 1, max: 5 },
  diet: String,
  waterIntake: { type: Number }, // liters
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('LifestyleLog', lifestyleLogSchema);
