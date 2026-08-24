import React from 'react';

export const LoadingSkeleton = ({ count = 6 }) => {
  return (
    <div className="row g-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="col-lg-4 col-md-6">
          <div className="glass-panel p-3 h-100 placeholder-glow">
            <div
              className="placeholder col-12 rounded-3 mb-3"
              style={{ height: '180px', backgroundColor: 'rgba(255,255,255,0.05)' }}
            ></div>
            <div
              className="placeholder col-6 rounded-2 mb-2"
              style={{ height: '20px', backgroundColor: 'rgba(255,255,255,0.08)' }}
            ></div>
            <div
              className="placeholder col-10 rounded-2 mb-3"
              style={{ height: '16px', backgroundColor: 'rgba(255,255,255,0.05)' }}
            ></div>
            <div className="d-flex justify-content-between pt-2">
              <div
                className="placeholder col-4 rounded-2"
                style={{ height: '24px', backgroundColor: 'rgba(255,255,255,0.08)' }}
              ></div>
              <div
                className="placeholder col-4 rounded-2"
                style={{ height: '24px', backgroundColor: 'rgba(255,255,255,0.08)' }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
