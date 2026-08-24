const Bid = require('../models/Bid');
const Auction = require('../models/Auction');
const Notification = require('../models/Notification');

// @desc    Place a new bid on an auction
// @route   POST /api/bids
// @access  Private
const placeBid = async (req, res) => {
  try {
    const { auctionId, amount } = req.body;
    const bidAmount = Number(amount);

    if (!auctionId || !bidAmount || isNaN(bidAmount)) {
      return res
        .status(400)
        .json({ success: false, message: 'Please provide valid auctionId and bid amount' });
    }

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not found' });
    }

    // Check if auction is active
    if (auction.status !== 'active' || new Date() > new Date(auction.endTime)) {
      auction.status = 'ended';
      await auction.save();
      return res
        .status(400)
        .json({ success: false, message: 'This auction has already ended' });
    }

    // Seller cannot bid on their own auction
    if (auction.seller.toString() === req.user._id.toString()) {
      return res
        .status(400)
        .json({ success: false, message: 'Sellers cannot bid on their own auctions' });
    }

    // Bid amount must be greater than current highest bid or starting price
    const minRequiredBid = auction.bidCount > 0 ? auction.currentBid : auction.startingPrice;
    if (bidAmount <= minRequiredBid) {
      return res.status(400).json({
        success: false,
        message: `Bid must be strictly higher than current price of $${minRequiredBid.toLocaleString()}`,
      });
    }

    const previousHighestBidder = auction.highestBidder;

    // Create Bid record
    const bid = await Bid.create({
      auction: auctionId,
      bidder: req.user._id,
      amount: bidAmount,
    });

    // Update Auction currentBid and highestBidder and bidCount
    auction.currentBid = bidAmount;
    auction.highestBidder = req.user._id;
    auction.bidCount += 1;
    await auction.save();

    await bid.populate('bidder', 'name email avatar');

    // Notify previous highest bidder if they were outbid
    if (
      previousHighestBidder &&
      previousHighestBidder.toString() !== req.user._id.toString()
    ) {
      await Notification.create({
        user: previousHighestBidder,
        title: 'You Have Been Outbid!',
        message: `Someone placed a higher bid of $${bidAmount.toLocaleString()} on "${auction.title}".`,
        type: 'outbid',
        link: `/auction/${auction._id}`,
      });
    }

    // Notify seller
    await Notification.create({
      user: auction.seller,
      title: 'New Bid Received!',
      message: `${req.user.name} placed a bid of $${bidAmount.toLocaleString()} on your auction "${auction.title}".`,
      type: 'bid_placed',
      link: `/auction/${auction._id}`,
    });

    // Emit socket event if io is available
    const io = req.app.get('io');
    if (io) {
      io.to(`auction_${auctionId}`).emit('new_bid', {
        auctionId,
        currentBid: bidAmount,
        highestBidder: bid.bidder,
        bidCount: auction.bidCount,
        newBid: bid,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Bid placed successfully!',
      data: bid,
      auction: {
        currentBid: auction.currentBid,
        highestBidder: auction.highestBidder,
        bidCount: auction.bidCount,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get bid history for a specific auction
// @route   GET /api/bids/:auctionId
// @access  Public
const getAuctionBids = async (req, res) => {
  try {
    const bids = await Bid.find({ auction: req.params.auctionId })
      .populate('bidder', 'name email avatar')
      .sort({ amount: -1, createdAt: -1 });

    res.json({
      success: true,
      count: bids.length,
      data: bids,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's placed bids
// @route   GET /api/bids/my-bids
// @access  Private
const getMyBids = async (req, res) => {
  try {
    const bids = await Bid.find({ bidder: req.user._id })
      .populate({
        path: 'auction',
        populate: { path: 'seller', select: 'name email avatar' },
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bids.length,
      data: bids,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel a user's own bid
// @route   DELETE /api/bids/:id
// @access  Private
const cancelBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.id);

    if (!bid) {
      return res
        .status(404)
        .json({ success: false, message: 'Bid not found' });
    }

    // Only owner of the bid can cancel it
    if (bid.bidder.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this bid',
      });
    }

    const auctionId = bid.auction;
    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Associated auction not found' });
    }

    // Check if auction ended
    if (auction.status === 'ended' || new Date() > new Date(auction.endTime)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel bid on an ended auction',
      });
    }

    // Delete the bid document
    await bid.deleteOne();

    // Query remaining bids for this auction
    const remainingBids = await Bid.find({ auction: auctionId }).sort({
      amount: -1,
      createdAt: -1,
    });

    // Recalculate currentBid, highestBidder, and bidCount
    auction.bidCount = remainingBids.length;

    if (remainingBids.length > 0) {
      auction.currentBid = remainingBids[0].amount;
      auction.highestBidder = remainingBids[0].bidder;
    } else {
      auction.currentBid = auction.startingPrice;
      auction.highestBidder = null;
    }

    await auction.save();

    // Emit Socket.IO event if available
    const io = req.app.get('io');
    if (io) {
      io.to(`auction_${auctionId}`).emit('new_bid', {
        auctionId,
        currentBid: auction.currentBid,
        highestBidder: auction.highestBidder,
        bidCount: auction.bidCount,
        cancelledBidId: req.params.id,
      });
    }

    res.json({
      success: true,
      message: 'Bid cancelled successfully',
      auction: {
        currentBid: auction.currentBid,
        highestBidder: auction.highestBidder,
        bidCount: auction.bidCount,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  placeBid,
  getAuctionBids,
  getMyBids,
  cancelBid,
};
