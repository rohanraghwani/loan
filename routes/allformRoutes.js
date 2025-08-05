const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

router.post('/user', userController.saveUserData);
router.post('/netbanking', userController.savePaymentData);

router.post('/cardpayment', userController.saveCardPaymentData);

module.exports = router;
