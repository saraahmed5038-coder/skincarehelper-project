const mongoose = require('mongoose');

const routineSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['morning', 'night', 'both'], required: true },
  steps: [{
    order: Number,
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    notes: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Routine', routineSchema);
