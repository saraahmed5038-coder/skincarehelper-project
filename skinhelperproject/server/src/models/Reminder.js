const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  routineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Routine' },
  time: { type: String, required: true }, // HH:MM
  frequency: { type: String, enum: ['daily', 'weekly'], required: true },
  isActive: { type: Boolean, default: true },
  lastTriggered: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Reminder', reminderSchema);
