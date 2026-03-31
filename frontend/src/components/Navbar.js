import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';

export default function Navbar({ navigateTo, currentScreen }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const handleNav = (screen) => {
    navigateTo(screen);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar" data-testid="navbar">
        <div className="container">
          <div className="navbar-content">
            <a 
              href="#" 
              className="logo" 
              data-testid="logo"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
            >
              <span className="logo-icon">⚡</span>
              <span>CampusCompute</span>
            </a>
            
            <ul className="nav-links" data-testid="nav-links">
              {navItems.map(item => (
                <li key={item.id}>
                  <a 
                    href="#" 
                    className={`nav-link ${currentScreen === item.id ? 'active' : ''}`}
                    data-testid={`nav-${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button 
              className="hamburger" 
              data-testid="hamburger-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <button 
              className="cta-button" 
              data-testid="start-computing-btn"
              onClick={() => navigateTo('marketplace')}
            >
              Start Computing →
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} data-testid="mobile-drawer">
        <div className="mobile-drawer-content">
          {navItems.map(item => (
            <a 
              key={item.id}
              href="#" 
              className={`mobile-nav-link ${currentScreen === item.id ? 'active' : ''}`}
              data-testid={`mobile-nav-${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay" 
          onClick={() => setMobileMenuOpen(false)}
          data-testid="mobile-overlay"
        />
      )}
    </>
  );
}
