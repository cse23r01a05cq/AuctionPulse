import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { auctionService } from '../services/auctionService';
import { watchlistService } from '../services/watchlistService';
import { AuctionCard } from '../components/AuctionCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import { FiSearch, FiFilter, FiSliders } from 'react-icons/fi';

export const Auctions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const initialCategory = searchParams.get('category') || 'All';

  const [auctions, setAuctions] = useState([]);
  const [watchlistIds, setWatchlistIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sort, setSort] = useState('endingSoon');

  const categories = [
    'All',
    'Real Estate',
    'Vehicles',
    'Electronics',
    'Home Appliances',
    'Furniture',
    'Collectibles',
    'Fashion',
    'Other',
  ];

  useEffect(() => {
    fetchAuctions();
    if (isAuthenticated) {
      fetchWatchlist();
    }
  }, [selectedCategory, sort, isAuthenticated]);

  const fetchWatchlist = async () => {
    try {
      const res = await watchlistService.getWatchlist();
      if (res.success) {
        setWatchlistIds(res.data.map((auc) => auc._id));
      }
    } catch (err) {
      console.error('Error fetching watchlist:', err.message);
    }
  };

  const fetchAuctions = async (searchQuery = search) => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (sort) params.sort = sort;
      if (searchQuery) params.search = searchQuery;

      const res = await auctionService.getAuctions(params);
      if (res.success) {
        setAuctions(res.data);
      }
    } catch (err) {
      console.error('Error loading auctions:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchAuctions(search);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container py-5">
      {/* Header Banner */}
      <div className="glass-panel p-4 p-md-5 mb-5 text-center">
        <h1 className="text-white fw-bold display-6 mb-2">Live Marketplace Auctions</h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
          Discover verified assets across multi-category listings, review live bid histories, and place bids in real-time.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="mt-4 mx-auto" style={{ maxWidth: '540px' }}>
          <div className="input-group">
            <span className="input-group-text bg-dark border-secondary text-secondary">
              <FiSearch />
            </span>
            <input
              type="text"
              className="form-control bg-dark border-secondary text-white"
              placeholder="Search auctions by title or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-ap-primary px-4" type="submit">
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Category Pills & Sorting Controls */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        {/* Category Pills Scrollable */}
        <div className="d-flex gap-2 overflow-auto pb-2 flex-grow-1">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm px-3 py-2 rounded-pill text-nowrap transition-all ${
                selectedCategory === cat
                  ? 'btn-ap-primary'
                  : 'btn-ap-outline text-secondary border-secondary'
              }`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown */}
        <div className="d-flex align-items-center gap-2">
          <FiSliders className="text-secondary" />
          <select
            className="form-select form-select-sm bg-dark border-secondary text-white rounded-3 py-2"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ width: '180px' }}
          >
            <option value="endingSoon">Ending Soon</option>
            <option value="lowestPrice">Lowest Starting Price</option>
            <option value="highestBid">Highest Current Bid</option>
            <option value="newest">Newest Listed</option>
          </select>
        </div>
      </div>

      {/* Auction Grid */}
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : auctions.length === 0 ? (
        <EmptyState
          title="No Active Auctions Found"
          message={`No active auctions matching "${selectedCategory}" category or search criteria.`}
        />
      ) : (
        <div className="row g-4">
          {auctions.map((auction) => (
            <div key={auction._id} className="col-lg-4 col-md-6">
              <AuctionCard
                auction={auction}
                isWatchlisted={watchlistIds.includes(auction._id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
