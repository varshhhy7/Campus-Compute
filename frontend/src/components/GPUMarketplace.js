import React from 'react';

const gpuData = [
  {
    id: 1,
    model: 'RTX 3080',
    vram: '10GB GDDR6X',
    location: 'Hyderabad, IN',
    price: '0.22',
    status: 'live'
  },
  {
    id: 2,
    model: 'RTX 3050',
    vram: '8GB GDDR6',
    location: 'Bangalore, IN',
    price: '0.12',
    status: 'live'
  },
  {
    id: 3,
    model: 'RTX 4060 Ti',
    vram: '16GB GDDR6',
    location: 'Mumbai, IN',
    price: '0.28',
    status: 'busy'
  },
  {
    id: 4,
    model: 'RTX 3070',
    vram: '8GB GDDR6',
    location: 'Delhi, IN',
    price: '0.18',
    status: 'live'
  },
  {
    id: 5,
    model: 'RTX 4090',
    vram: '24GB GDDR6X',
    location: 'Pune, IN',
    price: '0.65',
    status: 'live'
  },
  {
    id: 6,
    model: 'RTX 3060',
    vram: '12GB GDDR6',
    location: 'Chennai, IN',
    price: '0.15',
    status: 'busy'
  }
];

export default function GPUMarketplace() {
  return (
    <section className="gpu-marketplace" id="marketplace" data-testid="gpu-marketplace-section">
      <div className="container">
        <h2 className="section-title" data-testid="marketplace-title">GPU Marketplace</h2>
        <div className="gpu-grid">
          {gpuData.map((gpu) => (
            <div key={gpu.id} className="gpu-card" data-testid={`gpu-card-${gpu.id}`}>
              <div className="gpu-header">
                <h3 className="gpu-model" data-testid={`gpu-model-${gpu.id}`}>{gpu.model}</h3>
                <span className={`status-badge ${gpu.status}`} data-testid={`gpu-status-${gpu.id}`}>
                  <span className="status-dot"></span>
                  {gpu.status === 'live' ? 'Live' : 'Busy'}
                </span>
              </div>
              <div className="gpu-specs">
                <div className="gpu-spec" data-testid={`gpu-vram-${gpu.id}`}>VRAM: {gpu.vram}</div>
                <div className="gpu-spec" data-testid={`gpu-location-${gpu.id}`}>📍 {gpu.location}</div>
              </div>
              <div className="gpu-footer">
                <div className="gpu-price" data-testid={`gpu-price-${gpu.id}`}>
                  ${gpu.price}<span className="price-unit">/hr</span>
                </div>
                <button 
                  className="rent-button" 
                  data-testid={`rent-button-${gpu.id}`}
                  disabled={gpu.status === 'busy'}
                >
                  {gpu.status === 'live' ? 'Rent Now →' : 'In Use'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
