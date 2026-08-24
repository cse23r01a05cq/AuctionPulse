const express = require('express');
const router = express.Router();
const {
  createAuction,
  getAuctions,
  getAuctionById,
  getMyAuctions,
  updateAuction,
  deleteAuction,
} = require('../controllers/auctionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createAuction)
  .get(getAuctions);

router.get('/my-auctions', protect, getMyAuctions);

router.route('/:id')
  .get(getAuctionById)
  .put(protect, updateAuction)
  .delete(protect, deleteAuction);

module.exports = router;
