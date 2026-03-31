import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" data-testid="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-tagline" data-testid="footer-tagline">
            "The decentralized compute layer for the next generation of AI."
          </p>
          <div className="footer-links">
            <a href="#github" className="footer-link" data-testid="github-link">GitHub</a>
            <a href="#discord" className="footer-link" data-testid="discord-link">Discord</a>
            <a href="#contact" className="footer-link" data-testid="contact-link">Contact</a>
          </div>
          <p className="footer-copyright" data-testid="footer-copyright">
            © 2025 CampusCompute
          </p>
        </div>
      </div>
    </footer>
  );
}
