const Auction = require('../models/Auction');
const Notification = require('../models/Notification');

// @desc    Create a new auction
// @route   POST /api/auctions
// @access  Private
const createAuction = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      image,
      startingPrice,
      startTime,
      endTime,
    } = req.body;

    if (!title || !description || !category || !image || !startingPrice || !endTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields including end time',
      });
    }

    if (new Date(endTime) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Auction end time must be in the future',
      });
    }

    const auction = await Auction.create({
      title,
      description,
      category,
      image,
      startingPrice: Number(startingPrice),
      currentBid: Number(startingPrice),
      seller: req.user._id,
      startTime: startTime || new Date(),
      endTime,
      status: 'active',
    });

    await auction.populate('seller', 'name email avatar');

    // Create system notification
    await Notification.create({
      user: req.user._id,
      title: 'Auction Created',
      message: `Your auction "${title}" is now active!`,
      type: 'auction_created',
      link: `/auction/${auction._id}`,
    });

    res.status(201).json({
      success: true,
      data: auction,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all auctions (with search, category filter, sort)
// @route   GET /api/auctions
// @access  Public
const getAuctions = async (req, res) => {
  try {
    const { search, category, sort, status } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    } else {
      // By default show active auctions or all
      // We check expired auctions first
      query.status = 'active';
    }

    // Auto-update expired status
    const now = new Date();
    await Auction.updateMany(
      { status: 'active', endTime: { $lte: now } },
      { $set: { status: 'ended' } }
    );

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOptions = {};
    if (sort === 'endingSoon') {
      sortOptions = { endTime: 1 };
    } else if (sort === 'lowestPrice') {
      sortOptions = { currentBid: 1 };
    } else if (sort === 'highestBid') {
      sortOptions = { currentBid: -1 };
    } else if (sort === 'newest') {
      sortOptions = { createdAt: -1 };
    } else {
      sortOptions = { createdAt: -1 };
    }

    const auctions = await Auction.find(query)
      .populate('seller', 'name email avatar')
      .populate('highestBidder', 'name email avatar')
      .sort(sortOptions);

    res.json({
      success: true,
      count: auctions.length,
      data: auctions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single auction by ID
// @route   GET /api/auctions/:id
// @access  Public
const getAuctionById = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id)
      .populate('seller', 'name email avatar bio createdAt')
      .populate('highestBidder', 'name email avatar');

    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not found' });
    }

    // Check if status should be ended
    if (auction.status === 'active' && new Date() > new Date(auction.endTime)) {
      auction.status = 'ended';
      await auction.save();
    }

    res.json({
      success: true,
      data: auction,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's created auctions
// @route   GET /api/auctions/my-auctions
// @access  Private
const getMyAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find({ seller: req.user._id })
      .populate('highestBidder', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: auctions.length,
      data: auctions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update auction (Seller only)
// @route   PUT /api/auctions/:id
// @access  Private
const updateAuction = async (req, res) => {
  try {
    let auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not found' });
    }

    if (auction.seller.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: 'Not authorized to edit this auction' });
    }

    if (auction.bidCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot update auction after bids have been placed',
      });
    }

    auction = await Auction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('seller', 'name email avatar');

    res.json({
      success: true,
      data: auction,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete auction (Seller only)
// @route   DELETE /api/auctions/:id
// @access  Private
const deleteAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res
        .status(404)
        .json({ success: false, message: 'Auction not found' });
    }

    if (auction.seller.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: 'Not authorized to delete this auction' });
    }

    await auction.deleteOne();

    res.json({
      success: true,
      message: 'Auction deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createAuction,
  getAuctions,
  getAuctionById,
  getMyAuctions,
  updateAuction,
  deleteAuction,
};
