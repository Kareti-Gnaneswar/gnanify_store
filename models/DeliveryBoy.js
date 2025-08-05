const mongoose = require('mongoose');

// Embedded Rating Schema
const ratingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// DeliveryBoy Schema
const DeliveryBoySchema = new mongoose.Schema({
  name: {
    type: String,
    // required: true,
    // trim: true,
  },
  mobileNumber: {
    type: String,
    // required: true,
    unique: true,
  },
  vehicleType: {
    type: String,
  },
  AadharNumber: {
    type: Number,
  },
  pancardNumber: {
    type: String,
  },
  storeId: {
    type: Number,
  },
  drivingLicense: {
    type: String,
  },
  isRegistered: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['Online', 'Offline'],
    default: 'Offline'
  },
  ratings: [ratingSchema],

  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },

  totalRatings: {
    type: Number,
    default: 0
  },

  loginSessions: [
    {
      loginTime: {
        type: Date,
        required: true
      },
      logoutTime: {
        type: Date,
        default: null
      }
    }
  ],

  totalOnlineTimeInMs: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

DeliveryBoySchema.methods.updateAverageRating = function () {
  if (this.ratings.length === 0) {
    this.averageRating = 0;
    this.totalRatings = 0;
    return;
  }

  const total = this.ratings.reduce((sum, rating) => sum + rating.rating, 0);
  const avg = total / this.ratings.length;


  this.averageRating = Math.floor(avg * 10) / 10;
  this.totalRatings = this.ratings.length;
};

DeliveryBoySchema.pre('save', function (next) {
  if (this.isModified('ratings')) {
    this.updateAverageRating();
  }
  next();
});

  module.exports = mongoose.model('DeliveryBoy', DeliveryBoySchema);
