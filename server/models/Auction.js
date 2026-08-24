const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Auction title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Auction description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Real Estate',
        'Vehicles',
        'Electronics',
        'Home Appliances',
        'Furniture',
        'Collectibles',
        'Fashion',
        'Other',
      ],
      default: 'Other',
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    startingPrice: {
      type: Number,
      required: [true, 'Starting price is required'],
      min: [0, 'Price must be positive'],
    },
    currentBid: {
      type: Number,
      default: function () {
        return this.startingPrice;
      },
    },
    highestBidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startTime: {
      type: Date,
      default: Date.now,
    },
    endTime: {
      type: Date,
      required: [true, 'End time is required'],
    },
    status: {
      type: String,
      enum: ['active', 'ended', 'cancelled'],
      default: 'active',
    },
    bidCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual or method to update status if expired
auctionSchema.methods.checkStatus = function () {
  if (this.status === 'active' && new Date() > new Date(this.endTime)) {
    this.status = 'ended';
  }
  return this.status;
};

module.exports = mongoose.model('Auction', auctionSchema);
