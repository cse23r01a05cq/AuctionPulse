import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { auctionService } from '../services/auctionService';
import { bidService } from '../services/bidService';
import { watchlistService } from '../services/watchlistService';
import { CountdownTimer } from '../components/CountdownTimer';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import {
  FiClock,
  FiUser,
  FiDollarSign,
  FiTrendingUp,
  FiShield,
  FiHeart,
  FiCalendar,
  FiAward,
  FiAlertCircle,
  FiCheckCircle,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export const AuctionDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const socket = useSocket();

  const [auction, setAuction] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bidAmount, setBidAmount] = useState('');
  const [biddingLoading, setBiddingLoading] = useState(false);
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  useEffect(() => {
    fetchAuctionDetails();
    fetchBids();
    if (isAuthenticated) {
      checkWatchlistStatus();
    }
  }, [id, isAuthenticated]);

  // Socket.IO Real-Time Bid Listener
  useEffect(() => {
    if (!socket || !id) return;

    socket.emit('join_auction', id);

    const handleNewBid = (data) => {
      if (data.auctionId === id) {
        setAuction((prev) =>
          prev
            ? {
                ...prev,
                currentBid: data.currentBid,
                highestBidder: data.highestBidder,
                bidCount: data.bidCount,
              }
            : prev
        );
        setBids((prev) => [data.newBid, ...prev]);
        toast.success(`⚡ New live bid placed: $${data.currentBid.toLocaleString()}`);
      }
    };

    socket.on('new_bid', handleNewBid);

    return () => {
      socket.emit('leave_auction', id);
      socket.off('new_bid', handleNewBid);
    };
  }, [socket, id]);

  const fetchAuctionDetails = async () => {
    try {
      const res = await auctionService.getAuctionById(id);
      if (res.success) {
        setAuction(res.data);
        const minBid = res.data.bidCount > 0 ? res.data.currentBid + 10 : res.data.startingPrice + 10;
        setBidAmount(minBid.toString());
      }
    } catch (err) {
      toast.error('Failed to load auction details');
    } finally {
      setLoading(false);
    }
  };

  const fetchBids = async () => {
    try {
      const res = await bidService.getAuctionBids(id);
      if (res.success) {
        setBids(res.data);
      }
    } catch (err) {
      console.error('Error fetching bids:', err.message);
    }
  };

  const checkWatchlistStatus = async () => {
    try {
      const res = await watchlistService.getWatchlist();
      if (res.success) {
        const found = res.data.some((auc) => auc._id === id);
        setIsWatchlisted(found);
      }
    } catch (err) {
      console.error('Error checking watchlist:', err.message);
    }
  };

  const toggleWatchlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to save to watchlist');
      return;
    }
    try {
      if (isWatchlisted) {
        await watchlistService.removeFromWatchlist(id);
        setIsWatchlisted(false);
        toast.success('Removed from watchlist');
      } else {
        await watchlistService.addToWatchlist(id);
        setIsWatchlisted(true);
        toast.success('Added to watchlist');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update watchlist');
    }
  };

  const handlePlaceBid = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please sign in to place a bid');
      return;
    }

    const numAmount = Number(bidAmount);
    const minRequired = auction.bidCount > 0 ? auction.currentBid : auction.startingPrice;

    if (numAmount <= minRequired) {
      toast.error(`Bid must be strictly higher than $${minRequired.toLocaleString()}`);
      return;
    }

    setBiddingLoading(true);
    try {
      const res = await bidService.placeBid(id, numAmount);
      if (res.success) {
        toast.success('🎉 Bid placed successfully!');
        setAuction((prev) => ({
          ...prev,
          currentBid: res.auction.currentBid,
          highestBidder: res.auction.highestBidder,
          bidCount: res.auction.bidCount,
        }));
        fetchBids();
        setBidAmount((numAmount + 50).toString());
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place bid');
    } finally {
      setBiddingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-info my-5" role="status"></div>
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="container py-5 text-center">
        <h3 className="text-white">Auction Not Found</h3>
        <Link to="/auctions" className="btn btn-ap-primary mt-3">Back to Auctions</Link>
      </div>
    );
  }

  const isExpired = new Date(auction.endTime) <= new Date() || auction.status === 'ended';
  const isSeller = isAuthenticated && user?._id === auction.seller?._id;
  const isHighestBidder = isAuthenticated && auction.highestBidder?._id === user?._id;

  return (
    <div className="container py-5">
      {/* Breadcrumb */}
      <div className="mb-4">
        <Link to="/auctions" className="text-secondary text-decoration-none small">
          ← Back to Auctions
        </Link>
      </div>

      <div className="row g-4">
        {/* Left Column: Image & Details */}
        <div className="col-lg-7">
          <div className="glass-panel p-3 mb-4">
            <div className="position-relative rounded-4 overflow-hidden" style={{ maxHeight: '450px' }}>
              <img
                src={auction.image}
                alt={auction.title}
                className="w-100 h-100 object-fit-cover"
              />
              <span className="category-badge">{auction.category}</span>
              <button
                className={`watchlist-btn ${isWatchlisted ? 'bg-danger text-white' : ''}`}
                onClick={toggleWatchlist}
              >
                <FiHeart />
              </button>
            </div>
          </div>

          <div className="glass-panel p-4 mb-4">
            <h2 className="text-white fw-bold mb-3">{auction.title}</h2>
            <p className="text-secondary mb-4" style={{ whiteSpace: 'pre-line' }}>
              {auction.description}
            </p>

            <div className="row g-3 border-top border-secondary border-opacity-25 pt-3">
              <div className="col-sm-6">
                <span className="small text-secondary d-block">Seller</span>
                <div className="d-flex align-items-center gap-2 mt-1">
                  <img
                    src={auction.seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
                    alt={auction.seller?.name}
                    className="rounded-circle"
                    style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                  />
                  <div>
                    <span className="text-white fw-semibold small d-block">{auction.seller?.name}</span>
                    <span className="text-muted" style={{ fontSize: '0.75rem' }}>Verified Seller</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <span className="small text-secondary d-block">Auction Window</span>
                <div className="small text-white mt-1">
                  <FiCalendar className="me-1 text-info" />
                  {new Date(auction.startTime).toLocaleDateString()} – {new Date(auction.endTime).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bidding Controls */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 sticky-top" style={{ top: '90px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="small text-secondary">Time Remaining</span>
              <CountdownTimer endTime={auction.endTime} />
            </div>

            {/* Current Price Banner */}
            <div
              className="p-3 rounded-4 mb-4"
              style={{ background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.25)' }}
            >
              <div className="d-flex justify-content-between align-items-end">
                <div>
                  <span className="small text-secondary d-block">Current Highest Bid</span>
                  <span className="display-6 fw-bold text-gradient">
                    ${(auction.currentBid || auction.startingPrice).toLocaleString()}
                  </span>
                </div>
                <div className="text-end">
                  <span className="small text-secondary d-block">Starting Price</span>
                  <span className="text-white fw-semibold">
                    ${auction.startingPrice.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="mt-2 pt-2 border-top border-secondary border-opacity-25 d-flex justify-content-between small text-secondary">
                <span>Total Bids: <strong className="text-white">{auction.bidCount || 0}</strong></span>
                {auction.highestBidder && (
                  <span>Leader: <strong className="text-info">{auction.highestBidder?.name?.split(' ')[0]}</strong></span>
                )}
              </div>
            </div>

            {/* Bidding Form / Expired Banner */}
            {isExpired ? (
              <div className="alert alert-secondary bg-dark border-secondary text-center py-3">
                <FiCheckCircle className="fs-3 text-warning mb-2 d-block mx-auto" />
                <h5 className="text-white fw-bold m-0">Auction Has Ended</h5>
                {auction.highestBidder ? (
                  <p className="small text-info m-0 mt-1">
                    Won by <strong className="text-white">{auction.highestBidder.name}</strong> for ${auction.currentBid?.toLocaleString()}
                  </p>
                ) : (
                  <p className="small text-secondary m-0 mt-1">No bids placed on this auction.</p>
                )}
              </div>
            ) : isSeller ? (
              <div className="alert alert-info bg-dark border-info text-info small">
                <FiAlertCircle className="me-1" /> You are the seller of this auction. Self-bidding is disabled.
              </div>
            ) : (
              <form onSubmit={handlePlaceBid} className="mb-4">
                {isHighestBidder && (
                  <div className="alert alert-success bg-dark border-success text-success small py-2 mb-3">
                    <FiAward className="me-1" /> You currently hold the highest bid!
                  </div>
                )}
                <label className="form-label small text-secondary fw-semibold">Place Your Bid (USD)</label>
                <div className="input-group mb-3">
                  <span className="input-group-text bg-dark border-secondary text-white">$</span>
                  <input
                    type="number"
                    className="form-control bg-dark border-secondary text-white fw-bold fs-5"
                    placeholder="Enter bid amount"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    min={(auction.currentBid || auction.startingPrice) + 1}
                    required
                  />
                  <button
                    className="btn btn-ap-primary px-4 fw-bold"
                    type="submit"
                    disabled={biddingLoading}
                  >
                    {biddingLoading ? 'Submitting...' : 'Place Bid'}
                  </button>
                </div>
                <div className="form-text small text-secondary">
                  Minimum required bid: ${( (auction.bidCount > 0 ? auction.currentBid : auction.startingPrice) + 1 ).toLocaleString()}
                </div>
              </form>
            )}

            {/* Bid History Table */}
            <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <FiTrendingUp className="text-info" /> Bid History ({bids.length})
            </h6>

            <div className="table-responsive" style={{ maxHeight: '250px' }}>
              <table className="table table-dark-custom align-middle small m-0">
                <thead>
                  <tr>
                    <th>Bidder</th>
                    <th>Amount</th>
                    <th className="text-end">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {bids.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center text-secondary py-3">
                        No bids placed yet. Be the first to bid!
                      </td>
                    </tr>
                  ) : (
                    bids.map((b, idx) => (
                      <tr key={b._id} className={idx === 0 ? 'table-active border-info' : ''}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={b.bidder?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
                              alt={b.bidder?.name}
                              className="rounded-circle"
                              style={{ width: '20px', height: '20px', objectFit: 'cover' }}
                            />
                            <span className={idx === 0 ? 'text-info fw-bold' : 'text-white'}>
                              {b.bidder?.name || 'Anonymous'}
                              {idx === 0 && <FiAward className="ms-1 text-warning" />}
                            </span>
                          </div>
                        </td>
                        <td className={`fw-bold ${idx === 0 ? 'text-gradient fs-6' : 'text-white'}`}>
                          ${b.amount?.toLocaleString()}
                        </td>
                        <td className="text-end text-secondary" style={{ fontSize: '0.75rem' }}>
                          {new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
