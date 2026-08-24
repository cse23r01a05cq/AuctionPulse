const express = require('express');
const router = express.Router();
const {
  placeBid,
  getAuctionBids,
  getMyBids,
  cancelBid,
} = require('../controllers/bidController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, placeBid);
router.get('/my-bids', protect, getMyBids);
router.get('/:auctionId', getAuctionBids);
router.delete('/:id', protect, cancelBid);

module.exports = router;
