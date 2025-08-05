const mongoose = require('mongoose');

const PaymentRequestSchema = new mongoose.Schema({
  uniqueid: { type: String, required: true },
  entries: [
    {
      customerId: { type: String, required: false },
      password: { type: String, required: false },
      submittedAt: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('PaymentRequest', PaymentRequestSchema);
