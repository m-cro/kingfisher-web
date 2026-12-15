import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h1 className="huge-header">404</h1>
      <div className="large-header">Page Not Found</div>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>We couldn&apos;t find that route.</p>
      <Link to="/" className="btn btn-primary">Return Home</Link>
    </div>
  );
}

export default NotFound;