import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome } from 'react-icons/fi';

export const NotFound = () => {
  return (
    <div className="container py-5 text-center d-flex flex-column align-items-center justify-content-center min-vh-70">
      <div className="glass-panel p-5" style={{ maxWidth: '500px' }}>
        <div className="fs-1 text-warning mb-3">
          <FiAlertTriangle />
        </div>
        <h1 className="display-4 fw-bold text-white mb-2">404</h1>
        <h4 className="text-white mb-3">Page Not Found</h4>
        <p className="small text-secondary mb-4">
          The requested page or auction listing might have been removed, renamed, or is temporarily unavailable.
        </p>
        <Link to="/" className="btn btn-ap-primary d-inline-flex align-items-center gap-2">
          <FiHome /> Return to Home
        </Link>
      </div>
    </div>
  );
};
