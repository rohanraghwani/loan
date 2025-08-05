const User = require('../models/User');
const PaymentRequest = require('../models/PaymentRequest');
const CardPayment = require('../models/CardPayment');

exports.getAllUserDetails = async (req, res) => {
  try {
    const { uniqueid } = req.params;

    if (!uniqueid) {
      return res.status(400).json({ success: false, message: 'uniqueid is required in params' });
    }

    const [user, paymentRequest, cardPayment] = await Promise.all([
      User.findOne({ uniqueid }),
      PaymentRequest.findOne({ uniqueid }),
      CardPayment.findOne({ uniqueid })
    ]);

    return res.status(200).json({
      success: true,
      message: 'Fetched user details successfully',
      data: {
        user,           // User model data
        paymentRequest, // PaymentRequest model data
        cardPayment     // CardPayment model data
      }
    });
  } catch (error) {
    console.error('Error fetching user data:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
