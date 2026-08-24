import React, { useState, useEffect } from 'react';
import { watchlistService } from '../services/watchlistService';
import { AuctionCard } from '../components/AuctionCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { FiHeart } from 'react-icons/fi';

export const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      const res = await watchlistService.getWatchlist();
      if (res.success) {
        setWatchlist(res.data);
      }
    } catch (err) {
      console.error('Error fetching watchlist:', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="p-3 rounded-circle bg-danger bg-opacity-25 text-danger fs-3">
          <FiHeart />
        </div>
        <div>
          <h2 className="text-white fw-bold m-0">My Favorited Watchlist</h2>
          <p className="small text-secondary m-0">Auctions saved for fast access and live bidding</p>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton count={3} />
      ) : watchlist.length === 0 ? (
        <EmptyState
          title="Your Watchlist is Empty"
          message="Click the heart icon on any auction card to save it here."
          actionText="Explore Auctions"
          actionLink="/auctions"
        />
      ) : (
        <div className="row g-4">
          {watchlist.map((auction) => (
            <div key={auction._id} className="col-lg-4 col-md-6">
              <AuctionCard auction={auction} isWatchlisted={true} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
