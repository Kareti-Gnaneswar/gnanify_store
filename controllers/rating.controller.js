const DeliveryBoy = require('../models/DeliveryBoy');
const Order = require('../models/order.models');


exports.rateDeliveryBoy = async (req, res) => {
  try {
    const { deliveryBoyId } = req.params;
    const { orderId, rating } = req.body;
    const userId = req.userId;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid rating between 1 and 5 stars.'
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user_id: userId,
      deliveryboy_id: deliveryBoyId,
      status: 'delivered'
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found, not delivered by this delivery boy, or you do not have permission to rate it.'
      });
    }

    if (order.isRated) {
      return res.status(400).json({
        success: false,
        message: 'This order has already been rated.'
      });
    }

    const deliveryBoy = await DeliveryBoy.findById(deliveryBoyId);
    if (!deliveryBoy) {
      return res.status(404).json({
        success: false,
        message: 'Delivery boy not found.'
      });
    }

    const existingRatingIndex = deliveryBoy.ratings.findIndex(
      r => r.orderId.toString() === orderId
    );

    const ratingData = {
      userId,
      orderId,
      rating
    };

    if (existingRatingIndex >= 0) {
      deliveryBoy.ratings[existingRatingIndex] = ratingData;
    } else {
      deliveryBoy.ratings.push(ratingData);
    }

    order.isRated = true;
    
    await Promise.all([
      deliveryBoy.save(),
      order.save()
    ]);

    return res.status(200).json({
      success: true,
      message: 'Thank you for your rating!',
      data: {
        averageRating: deliveryBoy.averageRating,
        totalRatings: deliveryBoy.totalRatings,
        yourRating: rating
      }
    });
  } catch (error) {
    console.error('Error rating delivery boy:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your rating.',
      error: error.message
    });
  }
};

exports.getDeliveryBoyRatings = async (req, res) => {
  try {
    const { deliveryBoyId } = req.params;
    
    const deliveryBoy = await DeliveryBoy.findById(deliveryBoyId)
      .select('averageRating totalRatings ratings')
      .populate({
        path: 'ratings.userId',
        select: 'name email'
      });

    if (!deliveryBoy) {
      return res.status(404).json({
        success: false,
        message: 'Delivery boy not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        averageRating: deliveryBoy.averageRating,
        totalRatings: deliveryBoy.totalRatings,
        ratings: deliveryBoy.ratings
      }
    });
  } catch (error) {
    console.error('Error getting delivery boy ratings:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching ratings.',
      error: error.message
    });
  }
};