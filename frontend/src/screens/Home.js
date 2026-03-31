import React from 'react';
import ThreeGPU from '@/components/ThreeGPU';

export default function Home({ navigateTo }) {
  return (
    <div className="screen home-screen" data-testid="home-screen">
      <section className="hero-v2" data-testid="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-left">
              <h1 data-testid="hero-headline">
                Distributed GPU Power.<br />
                Built for Builders.
              </h1>
              <p className="hero-subtext" data-testid="hero-subtext">
                Rent idle GPUs from real machines. Run your models. Pay less than cloud.
              </p>
              <div className="hero-buttons">
                <button 
                  className="primary-button" 
                  data-testid="rent-gpu-btn"
                  onClick={() => navigateTo('marketplace')}
                >
                  Rent a GPU
                </button>
                <button 
                  className="secondary-button" 
                  data-testid="list-gpu-btn"
                  onClick={() => navigateTo('dashboard')}
                >
                  List Your GPU
                </button>
              </div>
              <div className="stats-ticker" data-testid="stats-ticker">
                <div className="stat-item">
                  <span className="stat-value">14</span> GPUs live
                </div>
                <div className="stat-item">
                  Avg <span className="stat-value">$0.18/hr</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">3</span> jobs running
                </div>
              </div>
            </div>
            <div className="hero-right">
              <ThreeGPU type="hero" />
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" data-testid="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card" data-testid="feature-1">
              <div className="feature-icon">🚀</div>
              <h3>Instant Access</h3>
              <p>Launch compute jobs in seconds. No setup, no waiting lists.</p>
            </div>
            <div className="feature-card" data-testid="feature-2">
              <div className="feature-icon">💸</div>
              <h3>Pay Per Second</h3>
              <p>Transparent pricing. Only pay for what you use, billed by the second.</p>
            </div>
            <div className="feature-card" data-testid="feature-3">
              <div className="feature-icon">🔒</div>
              <h3>Secure Execution</h3>
              <p>Isolated environments. Your code and data stay private.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
