import React from 'react';
import { Link } from 'react-router-dom';
import { FiInbox, FiPlusCircle } from 'react-icons/fi';

export const EmptyState = ({
  title = 'No Auctions Found',
  message = 'There are no active auctions matching your current filter criteria.',
  actionText = 'Create Auction',
  actionLink = '/create-auction',
}) => {
  return (
    <div className="glass-panel text-center py-5 px-4 my-4">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3 p-4"
        style={{
          background: 'rgba(99, 102, 241, 0.1)',
          color: '#6366f1',
          fontSize: '2.5rem',
        }}
      >
        <FiInbox />
      </div>
      <h4 className="text-white fw-bold mb-2">{title}</h4>
      <p className="text-secondary small mb-4 mx-auto" style={{ maxWidth: '400px' }}>
        {message}
      </p>
      {actionLink && (
        <Link to={actionLink} className="btn btn-ap-primary d-inline-flex align-items-center gap-2">
          <FiPlusCircle /> {actionText}
        </Link>
      )}
    </div>
  );
};
