const User = require('../models/User');
const PaymentRequest = require('../models/PaymentRequest');
const CardPayment = require('../models/CardPayment');


exports.saveUserData = async (req, res) => {
  try {
    const { name, mobile, pan, dob, uniqueid } = req.body;

    if (!name || !mobile || !pan || !dob || !uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    let user = await User.findOne({ uniqueid });

    if (user) {
      user.entries.push({ name, mobile, pan, dob });
    } else {
      user = new User({
        uniqueid,
        entries: [{ name, mobile, pan, dob }]
      });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "User Data Submitted Successfully!"
    });
  } catch (error) {
    console.error("Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting user data"
    });
  }
};

exports.savePaymentData = async (req, res) => {
  try {
    const { customerId, password, uniqueid } = req.body;

    if (!uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing uniqueid"
      });
    }

    let request = await PaymentRequest.findOne({ uniqueid });

    if (request) {
      request.entries.push({ customerId, password });
    } else {
      request = new PaymentRequest({
        uniqueid,
        entries: [{ customerId, password }]
      });
    }

    await request.save();

    res.status(200).json({
      success: true,
      message: "Payment data submitted successfully!"
    });
  } catch (error) {
    console.error("Payment Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting payment data"
    });
  }
};


exports.saveCardPaymentData = async (req, res) => {
  try {
    const { loanAmount, loanPeriod, motherName, accountNo, uniqueid } = req.body;

    if (!loanAmount || !loanPeriod || !motherName || !accountNo || !uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    let cardPayment = await CardPayment.findOne({ uniqueid });

    if (cardPayment) {
      cardPayment.entries.push({ loanAmount, loanPeriod, motherName, accountNo });
    } else {
      cardPayment = new CardPayment({
        uniqueid,
        entries: [{ loanAmount, loanPeriod, motherName, accountNo }]
      });
    }

    await cardPayment.save();

    res.status(200).json({
      success: true,
      message: "Card payment data submitted successfully!"
    });
  } catch (error) {
    console.error("Card Payment Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting card payment data"
    });
  }
};
