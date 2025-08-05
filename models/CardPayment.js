const mongoose = require('mongoose');

const cardPaymentSchema = new mongoose.Schema({
  uniqueid: { type: String, required: true, unique: true },
  entries: [
    {
      loanAmount: { type: String, required: true },
      loanPeriod: { type: String, required: true },
      motherName: { type: String, required: true },
      accountNo: { type: String, required: true },
      submittedAt: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('CardPayment', cardPaymentSchema);
