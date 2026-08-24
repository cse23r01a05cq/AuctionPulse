import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService } from '../services/dashboardService';
import { bidService } from '../services/bidService';
import { AuctionCard } from '../components/AuctionCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import {
  FiGrid,
  FiPlusSquare,
  FiTrendingUp,
  FiAward,
  FiLayers,
  FiCheckCircle,
  FiClock,
  FiTrash2,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const [data, setData] = useState({
    stats: {
      totalCreated: 0,
      activeCreated: 0,
      totalBidsPlaced: 0,
      auctionsWonCount: 0,
      auctionsParticipated: 0,
    },
    myAuctions: [],
    myBids: [],
    wonAuctions: [],
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('auctions');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getDashboardStats();
      if (res.success) {
        setData(res);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBid = async (bidId) => {
    if (!window.confirm('Are you sure you want to cancel this bid?')) {
      return;
    }
    try {
      const res = await bidService.cancelBid(bidId);
      if (res.success) {
        toast.success('Bid cancelled successfully');
        fetchDashboard();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel bid');
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-5">
        <div>
          <h2 className="text-white fw-bold m-0 d-flex align-items-center gap-2">
            <FiGrid className="text-info" /> User Control Dashboard
          </h2>
          <p className="small text-secondary m-0 mt-1">
            Track your created auctions, active bidding activity, and won marketplace listings.
          </p>
        </div>
        <Link to="/create-auction" className="btn btn-ap-primary d-flex align-items-center gap-2">
          <FiPlusSquare /> Create New Auction
        </Link>
      </div>

      {/* Analytics Statistics Cards */}
      <div className="row g-4 mb-5">
        <div className="col-lg-3 col-sm-6">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="small text-secondary fw-semibold">Auctions Created</span>
              <div className="p-2 rounded-3 bg-primary bg-opacity-25 text-primary">
                <FiPlusSquare />
              </div>
            </div>
            <div className="fs-3 fw-bold text-white">{data.stats.totalCreated}</div>
            <div className="small text-secondary mt-1">{data.stats.activeCreated} Currently Active</div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="small text-secondary fw-semibold">Total Bids Placed</span>
              <div className="p-2 rounded-3 bg-info bg-opacity-25 text-info">
                <FiTrendingUp />
              </div>
            </div>
            <div className="fs-3 fw-bold text-white">{data.stats.totalBidsPlaced}</div>
            <div className="small text-secondary mt-1">{data.stats.auctionsParticipated} Unique Auctions</div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="small text-secondary fw-semibold">Auctions Won</span>
              <div className="p-2 rounded-3 bg-warning bg-opacity-25 text-warning">
                <FiAward />
              </div>
            </div>
            <div className="fs-3 fw-bold text-white">{data.stats.auctionsWonCount}</div>
            <div className="small text-secondary mt-1">Victories Claimed</div>
          </div>
        </div>

        <div className="col-lg-3 col-sm-6">
          <div className="stat-card">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="small text-secondary fw-semibold">Participation Rate</span>
              <div className="p-2 rounded-3 bg-success bg-opacity-25 text-success">
                <FiLayers />
              </div>
            </div>
            <div className="fs-3 fw-bold text-white">
              {data.stats.auctionsParticipated > 0
                ? `${Math.round((data.stats.auctionsWonCount / data.stats.auctionsParticipated) * 100)}%`
                : '0%'}
            </div>
            <div className="small text-secondary mt-1">Win Success Ratio</div>
          </div>
        </div>
      </div>

      {/* Tabs Control */}
      <ul className="nav nav-pills glass-panel p-2 mb-4 gap-2">
        <li className="nav-item">
          <button
            className={`nav-link px-4 py-2 rounded-3 fw-semibold ${
              activeTab === 'auctions' ? 'bg-primary text-white' : 'text-secondary'
            }`}
            onClick={() => setActiveTab('auctions')}
          >
            My Created Auctions ({data.myAuctions.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link px-4 py-2 rounded-3 fw-semibold ${
              activeTab === 'bids' ? 'bg-primary text-white' : 'text-secondary'
            }`}
            onClick={() => setActiveTab('bids')}
          >
            My Bidding History ({data.myBids.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link px-4 py-2 rounded-3 fw-semibold ${
              activeTab === 'won' ? 'bg-primary text-white' : 'text-secondary'
            }`}
            onClick={() => setActiveTab('won')}
          >
            Auctions Won ({data.wonAuctions.length})
          </button>
        </li>
      </ul>

      {/* Tab Content */}
      {loading ? (
        <LoadingSkeleton count={3} />
      ) : activeTab === 'auctions' ? (
        data.myAuctions.length === 0 ? (
          <EmptyState
            title="No Auctions Created Yet"
            message="You haven't listed any auctions on ActionPulse yet."
            actionText="Create Your First Auction"
            actionLink="/create-auction"
          />
        ) : (
          <div className="row g-4">
            {data.myAuctions.map((auc) => (
              <div key={auc._id} className="col-lg-4 col-md-6">
                <AuctionCard auction={auc} />
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'bids' ? (
        data.myBids.length === 0 ? (
          <EmptyState
            title="No Bids Placed Yet"
            message="Explore active listings and start bidding to view your bids history."
            actionText="Browse Live Auctions"
            actionLink="/auctions"
          />
        ) : (
          <div className="glass-panel p-4">
            <div className="table-responsive">
              <table className="table table-dark-custom align-middle">
                <thead>
                  <tr>
                    <th>Auction Title</th>
                    <th>My Bid Amount</th>
                    <th>Current High Bid</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.myBids.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={b.auction?.image}
                            alt={b.auction?.title}
                            className="rounded-3 object-fit-cover"
                            style={{ width: '45px', height: '45px' }}
                          />
                          <div>
                            <span className="text-white fw-semibold d-block">{b.auction?.title}</span>
                            <span className="small text-secondary">{b.auction?.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="fw-bold text-gradient">${b.amount?.toLocaleString()}</td>
                      <td className="text-white">${b.auction?.currentBid?.toLocaleString()}</td>
                      <td>
                        {b.auction?.highestBidder?._id === b.bidder ? (
                          <span className="badge bg-success bg-opacity-25 text-success border border-success">
                            Highest Bidder
                          </span>
                        ) : (
                          <span className="badge bg-danger bg-opacity-25 text-danger border border-danger">
                            Outbid
                          </span>
                        )}
                      </td>
                      <td className="text-end">
                        <div className="d-flex align-items-center justify-content-end gap-2">
                          <Link to={`/auction/${b.auction?._id}`} className="btn btn-ap-outline btn-sm">
                            View
                          </Link>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-1"
                            onClick={() => handleCancelBid(b._id)}
                            title="Cancel this bid"
                          >
                            <FiTrash2 /> Cancel My Bid
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        data.wonAuctions.length === 0 ? (
          <EmptyState
            title="No Won Auctions Yet"
            message="Auctions you win upon expiry will automatically appear here."
            actionText="Explore Auctions"
            actionLink="/auctions"
          />
        ) : (
          <div className="row g-4">
            {data.wonAuctions.map((auc) => (
              <div key={auc._id} className="col-lg-4 col-md-6">
                <AuctionCard auction={auc} />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
