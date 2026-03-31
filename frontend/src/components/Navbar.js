import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar" data-testid="navbar">
      <div className="container">
        <div className="navbar-content">
          <a href="#" className="logo" data-testid="logo">
            <span className="logo-icon">⚡</span>
            <span>CampusCompute</span>
          </a>
          <ul className="nav-links" data-testid="nav-links">
            <li><a href="#marketplace" className="nav-link" data-testid="marketplace-link">Marketplace</a></li>
            <li><a href="#docs" className="nav-link" data-testid="docs-link">Docs</a></li>
            <li><a href="#pricing" className="nav-link" data-testid="pricing-link">Pricing</a></li>
          </ul>
          <button className="cta-button" data-testid="start-computing-btn">
            Start Computing →
          </button>
        </div>
      </div>
    </nav>
  );
}
