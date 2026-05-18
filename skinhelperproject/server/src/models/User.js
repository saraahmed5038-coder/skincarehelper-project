const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePhoto: { type: String },
  skinType: { type: String, enum: ['oily', 'dry', 'normal', 'combination', 'sensitive'] },
  budget: { type: Number },
  currency: { type: String, default: 'USD' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
