const express = require('express');
const router = express.Router();
const {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
} = require('../controllers/watchlistController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getWatchlist);
router.post('/:auctionId', protect, addToWatchlist);
router.delete('/:auctionId', protect, removeFromWatchlist);

module.exports = router;
