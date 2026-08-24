import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CountdownTimer } from './CountdownTimer';
import { watchlistService } from '../services/watchlistService';
import { useAuth } from '../context/AuthContext';
import { FiHeart, FiUser, FiArrowUpRight, FiLayers } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const AuctionCard = ({ auction, isWatchlisted: initialWatchlisted = false }) => {
  const { isAuthenticated } = useAuth();
  const [isWatchlisted, setIsWatchlisted] = useState(initialWatchlisted);
  const [loadingWatchlist, setLoadingWatchlist] = useState(false);

  const toggleWatchlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to save auctions to your watchlist');
      return;
    }

    setLoadingWatchlist(true);
    try {
      if (isWatchlisted) {
        await watchlistService.removeFromWatchlist(auction._id);
        setIsWatchlisted(false);
        toast.success('Removed from watchlist');
      } else {
        await watchlistService.addToWatchlist(auction._id);
        setIsWatchlisted(true);
        toast.success('Added to watchlist');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update watchlist');
    } finally {
      setLoadingWatchlist(false);
    }
  };

  const isExpired = new Date(auction.endTime) <= new Date() || auction.status === 'ended';

  return (
    <div className="glass-panel auction-card h-100 d-flex flex-column">
      {/* Image & Badges */}
      <div className="auction-card-img-wrap">
        <img src={auction.image} alt={auction.title} className="auction-card-img" />
        <span className="category-badge">{auction.category}</span>
        <button
          className={`watchlist-btn ${isWatchlisted ? 'bg-danger text-white' : ''}`}
          onClick={toggleWatchlist}
          disabled={loadingWatchlist}
          title={isWatchlisted ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          <FiHeart className={isWatchlisted ? 'fill-current' : ''} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <CountdownTimer endTime={auction.endTime} />
          <span className="small text-secondary d-flex align-items-center gap-1">
            <FiLayers /> {auction.bidCount || 0} bids
          </span>
        </div>

        <h5 className="text-white fw-bold my-2 text-truncate" title={auction.title}>
          {auction.title}
        </h5>

        <p className="small text-secondary mb-3 flex-grow-1 text-truncate-2" style={{ minHeight: '40px' }}>
          {auction.description}
        </p>

        {/* Pricing info */}
        <div className="border-top border-secondary border-opacity-25 pt-3 mt-auto">
          <div className="row g-2 align-items-center mb-3">
            <div className="col-6">
              <span className="d-block small text-secondary">Starting Price</span>
              <span className="small text-white fw-semibold">
                ${auction.startingPrice?.toLocaleString()}
              </span>
            </div>
            <div className="col-6 text-end">
              <span className="d-block small text-secondary">Highest Bid</span>
              <span className="fs-5 fw-bold text-gradient">
                ${(auction.currentBid || auction.startingPrice)?.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2 small text-secondary">
              <img
                src={auction.seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
                alt={auction.seller?.name || 'Seller'}
                className="rounded-circle"
                style={{ width: '22px', height: '22px', objectFit: 'cover' }}
              />
              <span className="text-truncate" style={{ maxWidth: '110px' }}>
                {auction.seller?.name || 'Seller'}
              </span>
            </div>

            <Link
              to={`/auction/${auction._id}`}
              className="btn btn-ap-primary btn-sm d-flex align-items-center gap-1"
            >
              {isExpired ? 'View Results' : 'Bid Now'} <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
