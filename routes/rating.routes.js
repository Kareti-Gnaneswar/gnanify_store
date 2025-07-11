const express = require('express');
const router = express.Router();
const { rateDeliveryBoy, getDeliveryBoyRatings } = require('../controllers/rating.controller');
const userAuth = require('../middlewares/userAuth');

router.post('/delivery-boy/:deliveryBoyId/rate', userAuth, rateDeliveryBoy);

router.get('/delivery-boy/:deliveryBoyId', getDeliveryBoyRatings);

module.exports = router;    