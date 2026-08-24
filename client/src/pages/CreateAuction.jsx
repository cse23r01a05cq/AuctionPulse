import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auctionService } from '../services/auctionService';
import { FiPlusSquare, FiImage, FiDollarSign, FiCalendar, FiTag, FiFileText } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const CreateAuction = () => {
  const navigate = useNavigate();

  const categories = [
    'Real Estate',
    'Vehicles',
    'Electronics',
    'Home Appliances',
    'Furniture',
    'Collectibles',
    'Fashion',
    'Other',
  ];

  // Default end time set to 3 days in future
  const defaultEndTime = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 16);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Real Estate',
    startingPrice: '',
    image: '',
    endTime: defaultEndTime,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.startingPrice ||
      !formData.image ||
      !formData.endTime
    ) {
      toast.error('Please complete all required fields');
      return;
    }

    if (Number(formData.startingPrice) <= 0) {
      toast.error('Starting price must be positive');
      return;
    }

    if (new Date(formData.endTime) <= new Date()) {
      toast.error('End date must be set in the future');
      return;
    }

    setLoading(true);
    try {
      const res = await auctionService.createAuction({
        ...formData,
        startingPrice: Number(formData.startingPrice),
      });

      if (res.success) {
        toast.success('🎉 Auction created successfully!');
        navigate(`/auction/${res.data._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create auction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="glass-panel p-4 p-md-5" style={{ maxWidth: '680px', width: '100%' }}>
        <div className="d-flex align-items-center gap-3 mb-4 border-bottom border-secondary border-opacity-25 pb-3">
          <div
            className="d-flex align-items-center justify-content-center rounded-3 bg-gradient p-3 text-white fs-3"
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)' }}
          >
            <FiPlusSquare />
          </div>
          <div>
            <h3 className="text-white fw-bold m-0">Create New Auction</h3>
            <p className="small text-secondary m-0">List your asset across multi-category bidding marketplace</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-3">
            <label className="form-label small text-secondary fw-semibold">Auction Title</label>
            <input
              type="text"
              name="title"
              className="form-control bg-dark border-secondary text-white"
              placeholder="e.g. 2023 Porsche 911 GT3 RS or Vintage Rolex Submariner"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category & Starting Price */}
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary fw-semibold">Category</label>
              <select
                name="category"
                className="form-select bg-dark border-secondary text-white"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label small text-secondary fw-semibold">Starting Price (USD)</label>
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <FiDollarSign />
                </span>
                <input
                  type="number"
                  name="startingPrice"
                  className="form-control bg-dark border-secondary text-white"
                  placeholder="1000"
                  value={formData.startingPrice}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
            </div>
          </div>

          {/* Image URL */}
          <div className="mb-3">
            <label className="form-label small text-secondary fw-semibold">Asset Image URL</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-secondary">
                <FiImage />
              </span>
              <input
                type="url"
                name="image"
                className="form-control bg-dark border-secondary text-white"
                placeholder="https://images.unsplash.com/..."
                value={formData.image}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-text small text-secondary">
              Provide a high-resolution direct web image URL (Unsplash, Imgur, etc.)
            </div>
          </div>

          {/* End Time */}
          <div className="mb-3">
            <label className="form-label small text-secondary fw-semibold">Auction Expiry / End Time</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-secondary">
                <FiCalendar />
              </span>
              <input
                type="datetime-local"
                name="endTime"
                className="form-control bg-dark border-secondary text-white"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="form-label small text-secondary fw-semibold">Detailed Asset Description</label>
            <textarea
              name="description"
              rows="4"
              className="form-control bg-dark border-secondary text-white"
              placeholder="Describe specifications, condition, provenance, warranty, and included accessories..."
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-ap-primary w-100 py-3 fw-bold fs-6 d-flex align-items-center justify-content-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status"></span>
            ) : (
              'Publish Auction'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
