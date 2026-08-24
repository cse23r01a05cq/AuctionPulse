import React from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export const Footer = () => {
  return (
    <footer className="glass-nav border-top border-secondary border-opacity-25 mt-auto pt-5 pb-4 text-secondary">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <Link className="d-flex align-items-center gap-2 fw-bold fs-4 text-white text-decoration-none mb-3" to="/">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 bg-gradient p-2"
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
                }}
              >
                <FiZap className="text-white fs-5" />
              </div>
              <span>
                Action<span className="text-gradient">Pulse</span>
              </span>
            </Link>
            <p className="small text-secondary pe-lg-4">
              Smart multi-category online auction marketplace powering high-stakes transparent bidding across luxury real estate, hypercars, electronics, rare collectibles, and fine art.
            </p>
            <div className="d-flex gap-3 text-white fs-5 mt-3">
              <a href="#github" className="text-secondary hover-text-white transition-all"><FiGithub /></a>
              <a href="#twitter" className="text-secondary hover-text-white transition-all"><FiTwitter /></a>
              <a href="#linkedin" className="text-secondary hover-text-white transition-all"><FiLinkedin /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-6">
            <h6 className="text-white fw-bold mb-3">Marketplace</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/auctions" className="text-secondary text-decoration-none hover-text-white">All Auctions</Link></li>
              <li><Link to="/auctions?category=Real+Estate" className="text-secondary text-decoration-none hover-text-white">Real Estate</Link></li>
              <li><Link to="/auctions?category=Vehicles" className="text-secondary text-decoration-none hover-text-white">Vehicles</Link></li>
              <li><Link to="/auctions?category=Electronics" className="text-secondary text-decoration-none hover-text-white">Electronics</Link></li>
              <li><Link to="/auctions?category=Collectibles" className="text-secondary text-decoration-none hover-text-white">Collectibles</Link></li>
            </ul>
          </div>

          {/* User Links */}
          <div className="col-lg-2 col-6">
            <h6 className="text-white fw-bold mb-3">Platform</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/create-auction" className="text-secondary text-decoration-none hover-text-white">Create Auction</Link></li>
              <li><Link to="/dashboard" className="text-secondary text-decoration-none hover-text-white">Dashboard</Link></li>
              <li><Link to="/watchlist" className="text-secondary text-decoration-none hover-text-white">Watchlist</Link></li>
              <li><Link to="/login" className="text-secondary text-decoration-none hover-text-white">Sign In</Link></li>
              <li><Link to="/register" className="text-secondary text-decoration-none hover-text-white">Register</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-4 col-md-6">
            <h6 className="text-white fw-bold mb-3">Stay Updated</h6>
            <p className="small text-secondary mb-3">
              Subscribe to receive instant notifications when high-value auctions enter final countdown.
            </p>
            <div className="input-group">
              <input
                type="email"
                className="form-control bg-dark border-secondary text-white small"
                placeholder="Enter your email address..."
              />
              <button className="btn btn-ap-primary btn-sm px-3" type="button">
                <FiMail className="me-1" /> Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-top border-secondary border-opacity-25 pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center small text-secondary">
          <div>© 2026 ActionPulse Inc. All rights reserved.</div>
          <div className="d-flex gap-3 mt-2 mt-md-0">
            <a href="#privacy" className="text-secondary text-decoration-none">Privacy Policy</a>
            <a href="#terms" className="text-secondary text-decoration-none">Terms of Service</a>
            <a href="#security" className="text-secondary text-decoration-none">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
