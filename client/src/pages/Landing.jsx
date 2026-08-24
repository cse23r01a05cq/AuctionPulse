import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { auctionService } from '../services/auctionService';
import { AuctionCard } from '../components/AuctionCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import {
  FiZap,
  FiTrendingUp,
  FiShield,
  FiClock,
  FiUserCheck,
  FiArrowRight,
  FiCheckCircle,
  FiHome,
  FiTruck,
  FiTv,
  FiBriefcase,
  FiAward,
  FiWatch,
  FiGrid,
} from 'react-icons/fi';

export const Landing = () => {
  const [featuredAuctions, setFeaturedAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      const res = await auctionService.getAuctions({ sort: 'endingSoon' });
      if (res.success) {
        setFeaturedAuctions(res.data.slice(0, 6));
      }
    } catch (err) {
      console.error('Error fetching featured auctions:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Real Estate', icon: <FiHome />, desc: 'Villas, penthouses & luxury plots', color: '#6366f1' },
    { name: 'Vehicles', icon: <FiTruck />, desc: 'Hypercars, sports coupes & classics', color: '#06b6d4' },
    { name: 'Electronics', icon: <FiTv />, desc: 'Pro workstations & flagship gear', color: '#ec4899' },
    { name: 'Home Appliances', icon: <FiBriefcase />, desc: 'Espresso machines & smart home tech', color: '#10b981' },
    { name: 'Furniture', icon: <FiGrid />, desc: 'Italian leather & designer pieces', color: '#f59e0b' },
    { name: 'Collectibles', icon: <FiWatch />, desc: 'Rare Rolex, art & signed memorabilia', color: '#8b5cf6' },
  ];

  return (
    <div className="landing-page pb-5">
      {/* 3D Glassmorphism Hero Section */}
      <section className="position-relative py-5 overflow-hidden">
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            {/* Left Content */}
            <div className="col-lg-6">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill glass-panel mb-4 border-info border-opacity-50">
                <FiZap className="text-info fs-5" />
                <span className="small text-info fw-semibold">Smart Multi-Category Bidding Platform</span>
              </div>

              <h1 className="display-4 fw-extrabold text-white mb-3 lh-sm">
                Bid. Compete. <br />
                <span className="text-gradient">Win The Exclusive.</span>
              </h1>

              <p className="lead text-secondary mb-4 pe-lg-4">
                Experience high-stakes live auctions with instant real-time bid sync, verified asset categories, transparent price discovery, and seamless user bidding.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <Link to="/auctions" className="btn btn-ap-primary btn-lg d-flex align-items-center gap-2">
                  Explore Live Auctions <FiArrowRight />
                </Link>
                <Link to="/create-auction" className="btn btn-ap-outline btn-lg">
                  Create Auction
                </Link>
              </div>

              {/* Stat Highlights */}
              <div className="row g-3 border-top border-secondary border-opacity-25 pt-4">
                <div className="col-4">
                  <div className="fs-3 fw-bold text-white">$4.8M+</div>
                  <div className="small text-secondary">Asset Value Sold</div>
                </div>
                <div className="col-4">
                  <div className="fs-3 fw-bold text-white">99.8%</div>
                  <div className="small text-secondary">Verified Bidders</div>
                </div>
                <div className="col-4">
                  <div className="fs-3 fw-bold text-white">&lt;50ms</div>
                  <div className="small text-secondary">Live Bid Latency</div>
                </div>
              </div>
            </div>

            {/* Right Visual 3D Showcase Card */}
            <div className="col-lg-6">
              <div className="position-relative">
                <div className="glass-panel p-4 floating-element border-info border-opacity-25 shadow-lg">
                  <div className="position-relative rounded-4 overflow-hidden mb-4" style={{ height: '300px' }}>
                    <img
                      src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000"
                      alt="Hero Porsche GT3"
                      className="w-100 h-100 object-fit-cover"
                    />
                    <span className="category-badge">Featured Asset</span>
                    <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-dark bg-opacity-75 backdrop-blur d-flex justify-between align-items-center">
                      <div>
                        <div className="small text-secondary">Porsche 911 GT3 RS Coupe</div>
                        <div className="fs-4 fw-bold text-gradient">$245,000</div>
                      </div>
                      <Link to="/auctions" className="btn btn-ap-primary btn-sm ms-auto">
                        Place Bid
                      </Link>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center text-secondary small">
                    <span className="d-flex align-items-center gap-1"><FiTrendingUp className="text-success" /> 8 Active Bidders</span>
                    <span className="d-flex align-items-center gap-1"><FiClock className="text-warning" /> Ends in 02d : 14h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-white fw-bold">Explore Premium Categories</h2>
            <p className="text-secondary mx-auto" style={{ maxWidth: '550px' }}>
              Browse curated luxury assets across verified multi-category digital auctions.
            </p>
          </div>

          <div className="row g-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <Link
                  to={`/auctions?category=${encodeURIComponent(cat.name)}`}
                  className="text-decoration-none"
                >
                  <div className="glass-panel p-4 h-100 d-flex align-items-center gap-3 transition-all hover-border">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 p-3 text-white fs-3"
                      style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                    >
                      {cat.icon}
                    </div>
                    <div>
                      <h5 className="text-white fw-bold m-0">{cat.name}</h5>
                      <p className="small text-secondary m-0 mt-1">{cat.desc}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Auctions Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="text-white fw-bold mb-1">Ending Soon Auctions</h2>
              <p className="text-secondary m-0">Don't miss final countdown opportunities.</p>
            </div>
            <Link to="/auctions" className="btn btn-ap-outline btn-sm">
              View All Auctions
            </Link>
          </div>

          {loading ? (
            <LoadingSkeleton count={3} />
          ) : (
            <div className="row g-4">
              {featuredAuctions.map((auc) => (
                <div key={auc._id} className="col-lg-4 col-md-6">
                  <AuctionCard auction={auc} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="py-5 bg-black bg-opacity-25">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-white fw-bold">How ActionPulse Works</h2>
            <p className="text-secondary">Four simple steps to start bidding or creating your own marketplace listings.</p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-lg-3 col-sm-6">
              <div className="glass-panel p-4 h-100">
                <div className="fs-1 text-gradient fw-bold mb-2">01</div>
                <h5 className="text-white fw-bold">Register Account</h5>
                <p className="small text-secondary">Create your verified account in under 60 seconds with secure JWT auth.</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="glass-panel p-4 h-100">
                <div className="fs-1 text-gradient fw-bold mb-2">02</div>
                <h5 className="text-white fw-bold">Discover Asset</h5>
                <p className="small text-secondary">Search multi-category catalog filtered by starting price and end date.</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="glass-panel p-4 h-100">
                <div className="fs-1 text-gradient fw-bold mb-2">03</div>
                <h5 className="text-white fw-bold">Place Live Bid</h5>
                <p className="small text-secondary">Enter competitive bids with instant Socket.IO real-time price updates.</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="glass-panel p-4 h-100">
                <div className="fs-1 text-gradient fw-bold mb-2">04</div>
                <h5 className="text-white fw-bold">Win & Claim</h5>
                <p className="small text-secondary">Be the highest bidder when countdown expires and claim your asset.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
