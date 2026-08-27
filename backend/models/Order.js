const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  customerName: { type: String, required: true },
  orderAmount: { type: Number, required: true },
  creditLimit: { type: Number, required: true },
  outstandingAmount: { type: Number, required: true },
  overdueDays: { type: Number, required: true },
  priority: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'], required: true },
  decision: { type: String, enum: ['RELEASE', 'REVIEW', 'HOLD'], required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['RELEASED', 'UNDER_REVIEW', 'ON_HOLD'], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
