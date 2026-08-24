import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { notificationService } from '../services/notificationService';
import {
  FiZap,
  FiPlusSquare,
  FiHeart,
  FiGrid,
  FiUser,
  FiLogOut,
  FiBell,
  FiCheckCircle,
  FiSearch,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
    }
  }, [isAuthenticated, location.pathname]);

  const fetchNotifications = async () => {
    try {
      const res = await notificationService.getNotifications();
      if (res.success) {
        setNotifications(res.data);
        setUnreadCount(res.unreadCount);
      }
    } catch (err) {
      console.error('Error fetching notifications:', err.message);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      toast.success('All notifications marked as read');
    } catch (err) {
      toast.error('Failed to update notifications');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg glass-nav sticky-top py-3">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-white" to="/">
          <div
            className="d-flex align-items-center justify-content-center rounded-3 bg-gradient p-2"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)',
            }}
          >
            <FiZap className="text-white fs-4" />
          </div>
          <span>
            Action<span className="text-gradient">Pulse</span>
          </span>
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler border-secondary text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-lg-1">
            <li className="nav-item">
              <Link
                className={`nav-link px-3 rounded-3 fw-medium ${
                  isActive('/') ? 'text-white bg-white bg-opacity-10' : 'text-secondary'
                }`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link px-3 rounded-3 fw-medium ${
                  isActive('/auctions') ? 'text-white bg-white bg-opacity-10' : 'text-secondary'
                }`}
                to="/auctions"
              >
                Auctions
              </Link>
            </li>

            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link
                    className={`nav-link px-3 rounded-3 fw-medium ${
                      isActive('/create-auction') ? 'text-white bg-white bg-opacity-10' : 'text-secondary'
                    }`}
                    to="/create-auction"
                  >
                    <FiPlusSquare className="me-1" /> Create Auction
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link px-3 rounded-3 fw-medium ${
                      isActive('/dashboard') ? 'text-white bg-white bg-opacity-10' : 'text-secondary'
                    }`}
                    to="/dashboard"
                  >
                    <FiGrid className="me-1" /> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link px-3 rounded-3 fw-medium ${
                      isActive('/watchlist') ? 'text-white bg-white bg-opacity-10' : 'text-secondary'
                    }`}
                    to="/watchlist"
                  >
                    <FiHeart className="me-1 text-danger" /> Watchlist
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Right User Controls */}
          <div className="d-flex align-items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Notification Dropdown */}
                <div className="position-relative">
                  <button
                    className="btn btn-ap-outline position-relative p-2 rounded-circle"
                    style={{ width: '42px', height: '42px' }}
                    onClick={() => setShowNotifications(!showNotifications)}
                  >
                    <FiBell className="fs-5" />
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div
                      className="glass-panel position-absolute end-0 mt-2 p-3"
                      style={{ width: '320px', zIndex: 1050, right: 0 }}
                    >
                      <div className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-2 mb-2">
                        <h6 className="m-0 text-white fw-bold">Notifications</h6>
                        {unreadCount > 0 && (
                          <button
                            className="btn btn-link btn-sm text-info text-decoration-none p-0"
                            onClick={handleMarkAllRead}
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="overflow-auto" style={{ maxHeight: '280px' }}>
                        {notifications.length === 0 ? (
                          <p className="text-secondary text-center small my-3">No notifications yet</p>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n._id}
                              className={`p-2 rounded-3 mb-2 small ${
                                n.isRead ? 'bg-transparent text-secondary' : 'bg-white bg-opacity-10 text-white'
                              }`}
                            >
                              <div className="fw-bold">{n.title}</div>
                              <div>{n.message}</div>
                              <div className="text-muted text-end" style={{ fontSize: '0.7rem' }}>
                                {new Date(n.createdAt).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Badge & Dropdown */}
                <div className="dropdown">
                  <button
                    className="btn btn-ap-outline dropdown-toggle d-flex align-items-center gap-2 py-1 px-3 rounded-pill"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <img
                      src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
                      alt={user?.name}
                      className="rounded-circle"
                      style={{ width: '28px', height: '28px', objectFit: 'cover' }}
                    />
                    <span className="text-white fw-semibold small">{user?.name?.split(' ')[0]}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end glass-panel border-secondary p-2 mt-2">
                    <li>
                      <Link className="dropdown-menu-item text-white text-decoration-none d-flex align-items-center gap-2 px-3 py-2 rounded-2 hover-bg" to="/profile">
                        <FiUser /> Profile & Settings
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-menu-item text-white text-decoration-none d-flex align-items-center gap-2 px-3 py-2 rounded-2 hover-bg" to="/dashboard">
                        <FiGrid /> Dashboard
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider border-secondary" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger d-flex align-items-center gap-2 px-3 py-2 rounded-2"
                        onClick={handleLogout}
                      >
                        <FiLogOut /> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-ap-outline px-4 py-2">
                  Login
                </Link>
                <Link to="/register" className="btn btn-ap-primary px-4 py-2">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
