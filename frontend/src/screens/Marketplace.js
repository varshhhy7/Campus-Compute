import React, { useState, useMemo } from 'react';
import { useAppState } from '@/context/AppStateContext';
import ThreeGPU from '@/components/ThreeGPU';

export default function Marketplace({ navigateTo }) {
  const { gpus, setSelectedGPU } = useAppState();
  const [filters, setFilters] = useState({
    vram: 'all',
    status: 'all',
    sortBy: 'price-low'
  });

  const filteredGPUs = useMemo(() => {
    let result = [...gpus];

    // Filter by VRAM
    if (filters.vram !== 'all') {
      if (filters.vram === '4-8') {
        result = result.filter(gpu => gpu.vram >= 4 && gpu.vram <= 8);
      } else if (filters.vram === '12+') {
        result = result.filter(gpu => gpu.vram >= 12);
      }
    }

    // Filter by status
    if (filters.status !== 'all') {
      result = result.filter(gpu => gpu.status === filters.status);
    }

    // Sort
    if (filters.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'vram-high') {
      result.sort((a, b) => b.vram - a.vram);
    }

    return result;
  }, [gpus, filters]);

  const handleRentGPU = (gpu) => {
    if (gpu.status === 'busy') return;
    setSelectedGPU(gpu);
    navigateTo('submit');
  };

  return (
    <div className="screen marketplace-screen" data-testid="marketplace-screen">
      <div className="container">
        <div className="breadcrumb" data-testid="breadcrumb">
          <span onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Home</span>
          <span> / </span>
          <span>Marketplace</span>
        </div>

        <h1 className="screen-title" data-testid="marketplace-title">GPU Marketplace</h1>
        <p className="screen-subtitle" data-testid="marketplace-subtitle">
          {filteredGPUs.length} GPUs available
        </p>

        <div className="filter-bar" data-testid="filter-bar">
          <div className="filter-group">
            <label className="filter-label" data-testid="vram-filter-label">VRAM</label>
            <select 
              className="filter-select" 
              data-testid="vram-filter"
              value={filters.vram}
              onChange={(e) => setFilters({...filters, vram: e.target.value})}
            >
              <option value="all">All</option>
              <option value="4-8">4-8 GB</option>
              <option value="12+">12+ GB</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label" data-testid="status-filter-label">Status</label>
            <select 
              className="filter-select" 
              data-testid="status-filter"
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="all">All</option>
              <option value="live">Live Only</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label" data-testid="sort-filter-label">Sort By</label>
            <select 
              className="filter-select" 
              data-testid="sort-filter"
              value={filters.sortBy}
              onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="vram-high">VRAM: High to Low</option>
            </select>
          </div>
        </div>

        <div className="gpu-grid-v2" data-testid="gpu-grid">
          {filteredGPUs.map((gpu) => (
            <div key={gpu.id} className="gpu-card-v2" data-testid={`gpu-card-${gpu.id}`}>
              <div className="gpu-3d-preview">
                <ThreeGPU type="thumbnail" />
              </div>
              
              <div className="gpu-card-content">
                <div className="gpu-header">
                  <h3 className="gpu-model" data-testid={`gpu-model-${gpu.id}`}>{gpu.model}</h3>
                  <span className={`status-badge ${gpu.status}`} data-testid={`gpu-status-${gpu.id}`}>
                    <span className="status-dot"></span>
                    {gpu.status === 'live' ? 'Live' : 'Busy'}
                  </span>
                </div>
                
                <div className="gpu-specs">
                  <div className="gpu-spec" data-testid={`gpu-vram-${gpu.id}`}>VRAM: {gpu.vramLabel}</div>
                  <div className="gpu-spec" data-testid={`gpu-location-${gpu.id}`}>📍 {gpu.location}</div>
                </div>
                
                <div className="gpu-footer">
                  <div className="gpu-price" data-testid={`gpu-price-${gpu.id}`}>
                    ${gpu.price.toFixed(2)}<span className="price-unit">/hr</span>
                  </div>
                  <button 
                    className="rent-button" 
                    data-testid={`rent-button-${gpu.id}`}
                    disabled={gpu.status === 'busy'}
                    onClick={() => handleRentGPU(gpu)}
                  >
                    {gpu.status === 'live' ? 'Rent Now →' : 'In Use'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
