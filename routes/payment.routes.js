const express = require('express');
const router = express.Router();
const user = require('../middlewares/userAuth');
const { initiatePayU,payuSuccess,payuFailure,verifyRazorpay } = require('../controllers/payment.controllers');
const userAuth = require('../middlewares/userAuth');

router.post('/verify/razorpay',userAuth, verifyRazorpay);
router.post('/payu/failure',userAuth,payuFailure);
router.post('/payu/success',userAuth,payuSuccess)
module.exports = router;
