import React, { useState, useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';
import ThreeGPU from '@/components/ThreeGPU';

export default function JobMonitor({ navigateTo }) {
  const { jobConfig } = useAppState();
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (!jobConfig) {
      navigateTo('marketplace');
      return;
    }

    const totalTime = parseFloat(jobConfig.estimatedTime) * 1000;
    setTimeRemaining(totalTime / 1000);

    const logMessages = [
      `Allocating node: ${jobConfig.gpu.model} · ${jobConfig.gpu.location}`,
      `Initializing compute environment...`,
      `Loading job: ${jobConfig.jobType.label}`,
      `Priority level: ${jobConfig.priority}`,
      `Starting execution...`,
      `Processing task: ${jobConfig.jobType.value}`,
      `Memory allocated: ${jobConfig.gpu.vramLabel}`,
      `Compute cycles initiated...`,
      `Progress checkpoint: 25%`,
      `Progress checkpoint: 50%`,
      `Progress checkpoint: 75%`,
      `Finalizing results...`,
      `Job completed successfully`,
      `Total cost: $${jobConfig.cost}`,
      `Execution time: ${jobConfig.estimatedTime}s`
    ];

    let logIndex = 0;
    let currentProgress = 0;

    const logInterval = setInterval(() => {
      if (logIndex < logMessages.length) {
        setLogs(prev => [...prev, logMessages[logIndex]]);
        logIndex++;
        
        currentProgress += (100 / logMessages.length);
        setProgress(Math.min(currentProgress, 100));
      } else {
        clearInterval(logInterval);
        setIsRunning(false);
      }
    }, totalTime / logMessages.length);

    const timeInterval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0.1) {
          clearInterval(timeInterval);
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => {
      clearInterval(logInterval);
      clearInterval(timeInterval);
    };
  }, [jobConfig, navigateTo]);

  if (!jobConfig) return null;

  return (
    <div className="screen monitor-screen" data-testid="monitor-screen">
      <div className="container">
        <div className="breadcrumb" data-testid="breadcrumb">
          <span onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Home</span>
          <span> / </span>
          <span onClick={() => navigateTo('marketplace')} style={{cursor: 'pointer'}}>Marketplace</span>
          <span> / </span>
          <span>Job Monitor</span>
        </div>

        <h1 className="screen-title" data-testid="monitor-title">
          {isRunning ? 'Job Running' : '✓ Job Complete'}
        </h1>

        <div className="monitor-layout">
          <div className="monitor-main">
            <div className="monitor-3d-panel" data-testid="monitor-3d-panel">
              <ThreeGPU type="progress" progress={progress} />
              <div className="progress-info">
                <div className="progress-text" data-testid="progress-text">
                  {progress.toFixed(0)}% Complete
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${progress}%` }}
                      data-testid="progress-fill"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="terminal-panel" data-testid="terminal-panel">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="terminal-title">Execution Log</span>
              </div>
              
              <div className="terminal-output" data-testid="terminal-output">
                {logs.map((log, index) => (
                  <div key={index} className="log-line" data-testid={`log-line-${index}`}>
                    <span className="log-prefix">[CampusCompute]</span>{' '}
                    <span className="log-content">{log}</span>
                  </div>
                ))}
                {isRunning && (
                  <div className="log-line">
                    <span className="log-prefix">[CampusCompute]</span>{' '}
                    <span className="log-content blinking-cursor">_</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="monitor-sidebar">
            <div className="job-info-panel" data-testid="job-info-panel">
              <h3>Job Details</h3>
              <div className="job-info-item">
                <span className="job-info-label">GPU</span>
                <span className="job-info-value" data-testid="job-gpu">{jobConfig.gpu.model}</span>
              </div>
              <div className="job-info-item">
                <span className="job-info-label">Task</span>
                <span className="job-info-value" data-testid="job-task">{jobConfig.jobType.label}</span>
              </div>
              <div className="job-info-item">
                <span className="job-info-label">Priority</span>
                <span className="job-info-value" data-testid="job-priority">{jobConfig.priority}</span>
              </div>
              <div className="job-info-item">
                <span className="job-info-label">Status</span>
                <span className="job-info-value" data-testid="job-status">
                  {isRunning ? (
                    <span className="status-running">● Running</span>
                  ) : (
                    <span className="status-complete">✓ Complete</span>
                  )}
                </span>
              </div>
              <div className="job-info-divider"></div>
              <div className="job-info-item">
                <span className="job-info-label">Time Remaining</span>
                <span className="job-info-value" data-testid="job-time-remaining">
                  {isRunning ? `${timeRemaining.toFixed(1)}s` : '0.0s'}
                </span>
              </div>
              <div className="job-info-item">
                <span className="job-info-label">Total Cost</span>
                <span className="job-info-value job-cost" data-testid="job-cost">
                  ${jobConfig.cost}
                </span>
              </div>

              {!isRunning && (
                <div className="job-actions">
                  <button 
                    className="primary-button" 
                    data-testid="download-result-btn"
                    style={{marginBottom: '0.75rem'}}
                  >
                    Download Result
                  </button>
                  <button 
                    className="secondary-button" 
                    data-testid="run-another-btn"
                    onClick={() => navigateTo('marketplace')}
                  >
                    Run Another Job
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
