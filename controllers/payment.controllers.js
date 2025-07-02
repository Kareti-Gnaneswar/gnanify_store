const crypto = require('crypto');
const Payment = require('../models/Payment');
const Order = require('../models/order.models');


const merchantKey = process.env.PAYU_MERCHANT_KEY||cYozYx;
const merchantSalt = process.env.PAYU_MERCHANT_SALT||XVWpowkUqPZ1uByK3pTytolGFfpTectL;
const payuBaseUrl = 'https://test.payu.in/_payment';

exports.verifyRazorpay = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    orderId,
  } = req.body;

  try {
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      await Payment.findOneAndUpdate(
        { orderId },
        {
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: 'SUCCESS',
        }
      );

      await Order.findByIdAndUpdate(orderId, { status: 'paid' });

      return res.status(200).json({
        success: true,
        message: "Razorpay payment verified successfully",
      });
    } else {
      return res.status(400).json({ success: false, message: "Invalid Razorpay signature" });
    }
  } catch (err) {
    console.error("Razorpay Verification Error:", err);
    return res.status(500).json({ success: false, message: "Server error during Razorpay verification" });
  }
};

exports.payuSuccess = async (req, res) => {
  const {
    mihpayid,
    txnid,
    status,
    hash,
    amount,
    productinfo,
    email,
    firstname,
  } = req.body;

  const hashString =
    `${merchantSalt}|${status}|||||||||||${email}|${firstname}|${productinfo}|${amount}|${txnid}|${merchantKey}`;
  const expectedHash = crypto.createHash('sha512').update(hashString).digest('hex');

  if (expectedHash !== hash) return res.status(400).send("Hash mismatch");

  try {
    await Payment.findOneAndUpdate({ txnid }, { status: 'SUCCESS', mihpayid });
    const payment = await Payment.findOne({ txnid });
    if (payment?.orderId) {
      await Order.findByIdAndUpdate(payment.orderId, { status: 'paid' });
    }

    return res.redirect('/payment-success');
  } catch (err) {
    console.error('PayU Success Error:', err);
    return res.status(500).send("Server error");
  }
};

exports.payuFailure = async (req, res) => {
  const { txnid } = req.body;
  await Payment.findOneAndUpdate({ txnid }, { status: 'FAILED' });
  return res.redirect('/payment-failure');
};
