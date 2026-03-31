import React, { useState, useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';

const jobTypes = [
  { value: 'matrix_ops', label: 'Matrix Operations', baseTime: 2.3 },
  { value: 'model_inference', label: 'Model Inference', baseTime: 5.8 },
  { value: 'custom_script', label: 'Custom Script', baseTime: 15.0 }
];

export default function JobSubmission({ navigateTo }) {
  const { selectedGPU, setJobConfig } = useAppState();
  const [jobType, setJobType] = useState(jobTypes[0]);
  const [duration, setDuration] = useState(5);
  const [priority, setPriority] = useState('standard');

  useEffect(() => {
    if (!selectedGPU) {
      navigateTo('marketplace');
    }
  }, [selectedGPU, navigateTo]);

  if (!selectedGPU) return null;

  const calculateCost = () => {
    const baseCost = selectedGPU.price * (duration / 60);
    const priorityMultiplier = priority === 'high' ? 1.5 : 1;
    return (baseCost * priorityMultiplier).toFixed(3);
  };

  const calculateEstimatedTime = () => {
    const baseTime = jobType.baseTime;
    const priorityFactor = priority === 'high' ? 0.7 : 1;
    return (baseTime * priorityFactor).toFixed(1);
  };

  const handleSubmit = () => {
    const config = {
      gpu: selectedGPU,
      jobType,
      duration,
      priority,
      cost: calculateCost(),
      estimatedTime: calculateEstimatedTime()
    };
    setJobConfig(config);
    navigateTo('monitor');
  };

  return (
    <div className="screen submit-screen" data-testid="submit-screen">
      <div className="container">
        <div className="breadcrumb" data-testid="breadcrumb">
          <span onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Home</span>
          <span> / </span>
          <span onClick={() => navigateTo('marketplace')} style={{cursor: 'pointer'}}>Marketplace</span>
          <span> / </span>
          <span>Submit Job</span>
        </div>

        <h1 className="screen-title" data-testid="submit-title">Configure Job</h1>

        <div className="submit-layout">
          <div className="submit-main">
            <div className="selected-gpu-panel" data-testid="selected-gpu-panel">
              <h3>Selected GPU</h3>
              <div className="selected-gpu-info">
                <div className="selected-gpu-header">
                  <h2 data-testid="selected-gpu-model">{selectedGPU.model}</h2>
                  <span className={`status-badge ${selectedGPU.status}`}>
                    <span className="status-dot"></span>
                    Live
                  </span>
                </div>
                <div className="selected-gpu-specs">
                  <span data-testid="selected-gpu-vram">VRAM: {selectedGPU.vramLabel}</span>
                  <span data-testid="selected-gpu-location">📍 {selectedGPU.location}</span>
                  <span data-testid="selected-gpu-price" className="selected-gpu-price">
                    ${selectedGPU.price.toFixed(2)}/hr
                  </span>
                </div>
              </div>
            </div>

            <div className="job-form-panel" data-testid="job-form-panel">
              <h3>Job Configuration</h3>
              
              <div className="form-group">
                <label className="form-label" data-testid="job-type-label">Task Type</label>
                <select 
                  className="form-select" 
                  data-testid="job-type-select"
                  value={jobType.value}
                  onChange={(e) => setJobType(jobTypes.find(j => j.value === e.target.value))}
                >
                  {jobTypes.map(job => (
                    <option key={job.value} value={job.value}>{job.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" data-testid="duration-label">
                  Duration Estimate: {duration} minutes
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="60" 
                  value={duration}
                  className="form-slider"
                  data-testid="duration-slider"
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                />
                <div className="slider-markers">
                  <span>1 min</span>
                  <span>60 min</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" data-testid="priority-label">Priority</label>
                <div className="priority-options" data-testid="priority-options">
                  <label className="priority-option">
                    <input 
                      type="radio" 
                      name="priority" 
                      value="standard"
                      checked={priority === 'standard'}
                      onChange={(e) => setPriority(e.target.value)}
                      data-testid="priority-standard"
                    />
                    <span>Standard</span>
                    <small>Normal queue</small>
                  </label>
                  <label className="priority-option">
                    <input 
                      type="radio" 
                      name="priority" 
                      value="high"
                      checked={priority === 'high'}
                      onChange={(e) => setPriority(e.target.value)}
                      data-testid="priority-high"
                    />
                    <span>High Priority</span>
                    <small>+50% cost, faster allocation</small>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="submit-sidebar">
            <div className="cost-summary" data-testid="cost-summary">
              <h3>Cost Summary</h3>
              <div className="cost-item">
                <span>GPU Rate</span>
                <span data-testid="cost-gpu-rate">${selectedGPU.price.toFixed(2)}/hr</span>
              </div>
              <div className="cost-item">
                <span>Duration</span>
                <span data-testid="cost-duration">{duration} min</span>
              </div>
              <div className="cost-item">
                <span>Priority</span>
                <span data-testid="cost-priority">{priority === 'high' ? '+50%' : 'Standard'}</span>
              </div>
              <div className="cost-divider"></div>
              <div className="cost-item cost-total">
                <span>Estimated Cost</span>
                <span data-testid="cost-total">${calculateCost()}</span>
              </div>
              <div className="cost-item">
                <span>Est. Completion</span>
                <span data-testid="cost-time">~{calculateEstimatedTime()}s</span>
              </div>
              <button 
                className="submit-job-button" 
                data-testid="submit-job-btn"
                onClick={handleSubmit}
              >
                Launch Job →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
