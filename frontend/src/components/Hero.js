import React from 'react';

export default function Hero() {
  return (
    <section className="hero" data-testid="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 data-testid="hero-headline">Distributed GPU Power.<br />Built for Builders.</h1>
          <p className="hero-subtext" data-testid="hero-subtext">
            Rent idle GPUs from real machines. Run your models. Pay less than cloud.
          </p>
          <div className="hero-buttons">
            <button className="primary-button" data-testid="rent-gpu-btn">
              Rent a GPU
            </button>
            <button className="secondary-button" data-testid="list-gpu-btn">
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
      </div>
    </section>
  );
}
