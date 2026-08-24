const Auction = require('../models/Auction');
const Bid = require('../models/Bid');

// @desc    Get user dashboard stats & activity breakdown
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Total Auctions Created by user
    const totalCreated = await Auction.countDocuments({ seller: userId });

    // 2. Active Auctions created by user
    const activeCreated = await Auction.countDocuments({
      seller: userId,
      status: 'active',
      endTime: { $gt: new Date() },
    });

    // 3. Total Bids placed by user
    const userBids = await Bid.find({ bidder: userId });
    const totalBidsCount = userBids.length;

    // 4. Unique Auctions Participated in
    const uniqueAuctionIds = [
      ...new Set(userBids.map((b) => b.auction.toString())),
    ];
    const participatedCount = uniqueAuctionIds.length;

    // 5. Auctions Won by user (ended, and highestBidder === userId)
    const wonAuctions = await Auction.find({
      highestBidder: userId,
      $or: [{ status: 'ended' }, { endTime: { $lte: new Date() } }],
    }).populate('seller', 'name email avatar');

    const totalWonCount = wonAuctions.length;

    // 6. User's created auctions list
    const myAuctions = await Auction.find({ seller: userId })
      .populate('highestBidder', 'name email avatar')
      .sort({ createdAt: -1 });

    // 7. User's bids list
    const myBids = await Bid.find({ bidder: userId })
      .populate({
        path: 'auction',
        populate: { path: 'highestBidder seller', select: 'name email avatar' },
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      stats: {
        totalCreated,
        activeCreated,
        totalBidsPlaced: totalBidsCount,
        auctionsWonCount: totalWonCount,
        auctionsParticipated: participatedCount,
      },
      myAuctions,
      myBids,
      wonAuctions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardStats,
};
