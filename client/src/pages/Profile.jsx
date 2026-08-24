import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { FiUser, FiMail, FiCalendar, FiEdit2, FiCheck, FiAward, FiGrid, FiTrendingUp } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const Profile = () => {
  const { user, updateUserProfileState } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });

  const [stats, setStats] = useState({
    totalAuctionsCreated: 0,
    totalBidsPlaced: 0,
    auctionsWon: 0,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile');
      if (res.data.success) {
        const d = res.data.data;
        setProfileData({
          name: d.name,
          email: d.email,
          bio: d.bio || '',
          avatar: d.avatar || '',
        });
        setStats(d.stats);
      }
    } catch (err) {
      console.error('Error fetching profile:', err.message);
    }
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/users/profile', profileData);
      if (res.data.success) {
        toast.success('Profile updated successfully!');
        updateUserProfileState(res.data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row g-4 justify-content-center">
        {/* Left Card: Profile Avatar & Stats */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 text-center">
            <img
              src={profileData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'}
              alt={profileData.name}
              className="rounded-circle mb-3 border border-3 border-info"
              style={{ width: '120px', height: '120px', objectFit: 'cover' }}
            />
            <h4 className="text-white fw-bold m-0">{profileData.name}</h4>
            <p className="small text-secondary mb-3">{profileData.email}</p>
            <p className="small text-secondary fst-italic px-3 mb-4">{profileData.bio || 'Auction Enthusiast'}</p>

            <div className="d-flex justify-content-center gap-2 small text-secondary border-top border-secondary border-opacity-25 pt-3">
              <FiCalendar /> Member since {new Date(user?.createdAt || Date.now()).getFullYear()}
            </div>
          </div>

          <div className="glass-panel p-4 mt-4">
            <h6 className="text-white fw-bold mb-3">Activity Summary</h6>
            <div className="d-flex justify-content-between align-items-center mb-3 text-secondary">
              <span className="d-flex align-items-center gap-2"><FiGrid className="text-primary" /> Created</span>
              <strong className="text-white">{stats.totalAuctionsCreated}</strong>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3 text-secondary">
              <span className="d-flex align-items-center gap-2"><FiTrendingUp className="text-info" /> Bids Placed</span>
              <strong className="text-white">{stats.totalBidsPlaced}</strong>
            </div>
            <div className="d-flex justify-content-between align-items-center text-secondary">
              <span className="d-flex align-items-center gap-2"><FiAward className="text-warning" /> Won</span>
              <strong className="text-white">{stats.auctionsWon}</strong>
            </div>
          </div>
        </div>

        {/* Right Card: Profile Edit Form */}
        <div className="col-lg-7">
          <div className="glass-panel p-4 p-md-5">
            <h4 className="text-white fw-bold mb-4 d-flex align-items-center gap-2">
              <FiEdit2 className="text-info" /> Edit Account Settings
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small text-secondary fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control bg-dark border-secondary text-white"
                  value={profileData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small text-secondary fw-semibold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control bg-dark border-secondary text-white"
                  value={profileData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small text-secondary fw-semibold">Avatar Image URL</label>
                <input
                  type="url"
                  name="avatar"
                  className="form-control bg-dark border-secondary text-white"
                  value={profileData.avatar}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small text-secondary fw-semibold">Bio / Collector Statement</label>
                <textarea
                  name="bio"
                  rows="3"
                  className="form-control bg-dark border-secondary text-white"
                  placeholder="Tell other bidders about your collection interests..."
                  value={profileData.bio}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-ap-primary px-4 py-2 d-inline-flex align-items-center gap-2"
                disabled={loading}
              >
                {loading ? 'Saving...' : <><FiCheck /> Save Changes</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
