const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  purchaseDate: { type: Date },
  expirationDate: { type: Date },
  percentageUsed: { type: Number, min: 0, max: 100, default: 0 },
  notifyDaysBefore: { type: Number, default: 7 }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
