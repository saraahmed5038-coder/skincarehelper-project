const mongoose = require('mongoose');

const skinTestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  answers: [{ question: String, answer: String }],
  skinType: String,
  skinConcerns: [String],
  healthScore: Number, // 0-100
}, { timestamps: true });

module.exports = mongoose.model('SkinTest', skinTestSchema);
