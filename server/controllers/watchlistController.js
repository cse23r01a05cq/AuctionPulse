const Watchlist = require('../models/Watchlist');
const Auction = require('../models/Auction');

// @desc    Add auction to user watchlist
// @route   POST /api/watchlist/:auctionId
// @access  Private
const addToWatchlist = async (req, res) => {
  try {
    const { auctionId } = req.params;

    const auction = await Auction.findById(auctionId);
    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not found' });
    }

    const existing = await Watchlist.findOne({
      user: req.user._id,
      auction: auctionId,
    });

    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: 'Auction already in watchlist' });
    }

    const watchlistItem = await Watchlist.create({
      user: req.user._id,
      auction: auctionId,
    });

    res.status(201).json({
      success: true,
      message: 'Added to watchlist',
      data: watchlistItem,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove auction from watchlist
// @route   DELETE /api/watchlist/:auctionId
// @access  Private
const removeFromWatchlist = async (req, res) => {
  try {
    const { auctionId } = req.params;

    const deleted = await Watchlist.findOneAndDelete({
      user: req.user._id,
      auction: auctionId,
    });

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not in watchlist' });
    }

    res.json({
      success: true,
      message: 'Removed from watchlist',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all auctions in user watchlist
// @route   GET /api/watchlist
// @access  Private
const getWatchlist = async (req, res) => {
  try {
    const items = await Watchlist.find({ user: req.user._id })
      .populate({
        path: 'auction',
        populate: { path: 'seller highestBidder', select: 'name email avatar' },
      })
      .sort({ createdAt: -1 });

    const auctions = items.map((item) => item.auction).filter(Boolean);

    res.json({
      success: true,
      count: auctions.length,
      data: auctions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
};
