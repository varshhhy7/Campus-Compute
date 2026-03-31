import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';

const mockJobHistory = [
  { id: 1, timestamp: '2025-01-15 14:23', task: 'Matrix Operations', duration: '2.3s', payout: '$0.004' },
  { id: 2, timestamp: '2025-01-15 12:18', task: 'Model Inference', duration: '5.8s', payout: '$0.012' },
  { id: 3, timestamp: '2025-01-15 09:45', task: 'Custom Script', duration: '45.2s', payout: '$0.089' },
  { id: 4, timestamp: '2025-01-14 18:30', task: 'Matrix Operations', duration: '2.1s', payout: '$0.004' },
  { id: 5, timestamp: '2025-01-14 15:22', task: 'Model Inference', duration: '6.2s', payout: '$0.013' }
];

const mockEarningsData = [
  { day: 'Mon', earnings: 0.45 },
  { day: 'Tue', earnings: 0.82 },
  { day: 'Wed', earnings: 0.63 },
  { day: 'Thu', earnings: 1.24 },
  { day: 'Fri', earnings: 0.91 },
  { day: 'Sat', earnings: 1.56 },
  { day: 'Sun', earnings: 1.12 }
];

export default function Dashboard({ navigateTo }) {
  const { providerOnline, setProviderOnline } = useAppState();

  const totalEarnings = mockEarningsData.reduce((sum, day) => sum + day.earnings, 0);
  const totalJobs = mockJobHistory.length;
  const maxEarnings = Math.max(...mockEarningsData.map(d => d.earnings));

  return (
    <div className="screen dashboard-screen" data-testid="dashboard-screen">
      <div className="container">
        <div className="breadcrumb" data-testid="breadcrumb">
          <span onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Home</span>
          <span> / </span>
          <span>Provider Dashboard</span>
        </div>

        <div className="dashboard-header">
          <h1 className="screen-title" data-testid="dashboard-title">Provider Dashboard</h1>
          <div className="gpu-status-toggle" data-testid="gpu-status-toggle">
            <span className="toggle-label">GPU Status:</span>
            <button 
              className={`status-toggle-btn ${providerOnline ? 'online' : 'offline'}`}
              data-testid="status-toggle-btn"
              onClick={() => setProviderOnline(!providerOnline)}
            >
              {providerOnline ? '● Online' : '○ Offline'}
            </button>
          </div>
        </div>

        <div className="stats-cards" data-testid="stats-cards">
          <div className="stat-card" data-testid="stat-total-earnings">
            <div className="stat-card-icon">💰</div>
            <div className="stat-card-content">
              <div className="stat-card-value">${totalEarnings.toFixed(2)}</div>
              <div className="stat-card-label">Total Earnings</div>
            </div>
          </div>

          <div className="stat-card" data-testid="stat-jobs-served">
            <div className="stat-card-icon">⚙️</div>
            <div className="stat-card-content">
              <div className="stat-card-value">{totalJobs}</div>
              <div className="stat-card-label">Jobs Served</div>
            </div>
          </div>

          <div className="stat-card" data-testid="stat-uptime">
            <div className="stat-card-icon">⏱️</div>
            <div className="stat-card-content">
              <div className="stat-card-value">98.5%</div>
              <div className="stat-card-label">Uptime</div>
            </div>
          </div>

          <div className="stat-card" data-testid="stat-current-status">
            <div className="stat-card-icon">🟢</div>
            <div className="stat-card-content">
              <div className="stat-card-value">{providerOnline ? 'Active' : 'Paused'}</div>
              <div className="stat-card-label">Current Status</div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="earnings-chart-panel" data-testid="earnings-chart-panel">
            <h3>Earnings (Last 7 Days)</h3>
            <svg width="100%" height="250" className="earnings-chart" data-testid="earnings-chart">
              {mockEarningsData.map((day, index) => {
                const barHeight = (day.earnings / maxEarnings) * 180;
                const barWidth = 60;
                const x = index * 90 + 40;
                const y = 200 - barHeight;

                return (
                  <g key={day.day}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      fill="#6366f1"
                      opacity="0.8"
                      data-testid={`bar-${index}`}
                    />
                    <text
                      x={x + barWidth / 2}
                      y="220"
                      textAnchor="middle"
                      fill="#a1a1aa"
                      fontSize="12"
                      fontFamily="DM Mono, monospace"
                    >
                      {day.day}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      fill="#e4e4e7"
                      fontSize="11"
                      fontFamily="DM Mono, monospace"
                    >
                      ${day.earnings.toFixed(2)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="job-history-panel" data-testid="job-history-panel">
            <h3>Recent Jobs</h3>
            <div className="job-history-table">
              <div className="table-header">
                <div className="table-col">Timestamp</div>
                <div className="table-col">Task</div>
                <div className="table-col">Duration</div>
                <div className="table-col">Payout</div>
              </div>
              {mockJobHistory.map((job) => (
                <div key={job.id} className="table-row" data-testid={`job-row-${job.id}`}>
                  <div className="table-col" data-testid={`job-timestamp-${job.id}`}>{job.timestamp}</div>
                  <div className="table-col" data-testid={`job-task-${job.id}`}>{job.task}</div>
                  <div className="table-col" data-testid={`job-duration-${job.id}`}>{job.duration}</div>
                  <div className="table-col job-payout" data-testid={`job-payout-${job.id}`}>{job.payout}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
