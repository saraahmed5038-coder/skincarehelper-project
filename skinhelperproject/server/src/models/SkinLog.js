const mongoose = require('mongoose');

const skinLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  skinCondition: { type: String, enum: ['oily', 'dry', 'normal', 'sensitive', 'irritated'] },
  productsUsed: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    usageTime: { type: String, enum: ['AM', 'PM'] }
  }],
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('SkinLog', skinLogSchema);
