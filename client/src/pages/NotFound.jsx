import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-content">
      <div className="placeholder-view">
        <span style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</span>
        <h2>404 - Page Not Found</h2>
        <p style={{ marginBottom: '20px' }}>
          The page you requested does not exist in the TeamSync Vision workspace.
        </p>
        <Link 
          to="/" 
          style={{ 
            color: 'var(--primary)', 
            fontWeight: 600, 
            textDecoration: 'none',
            border: '1px solid var(--border-color)',
            padding: '8px 16px',
            borderRadius: 'var(--radius)'
          }}
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
