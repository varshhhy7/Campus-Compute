import React, { useState } from 'react';

const jobTypes = [
  { value: 'matrix_ops', label: 'Matrix Operations', time: '2.3s', cost: '0.004' },
  { value: 'model_inference', label: 'Model Inference', time: '5.8s', cost: '0.012' },
  { value: 'training_run', label: 'Training Run', time: '45.2s', cost: '0.089' }
];

export default function JobSubmission() {
  const [selectedJob, setSelectedJob] = useState(jobTypes[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);

  const simulateJob = () => {
    setIsRunning(true);
    setLogs([]);
    setProgress(0);

    // Simulate job execution with logs
    const logSequence = [
      { delay: 0, text: 'Assigning node... RTX 3050 · Hyderabad' },
      { delay: 800, text: `Job started: ${selectedJob.value}` },
      { delay: 1600, progress: 20 },
      { delay: 2400, progress: 40 },
      { delay: 3200, progress: 60 },
      { delay: 4000, progress: 80 },
      { delay: 4800, progress: 100 },
      { delay: 5200, text: `Result ready. Time: ${selectedJob.time} · Cost: $${selectedJob.cost}` }
    ];

    logSequence.forEach(({ delay, text, progress: prog }) => {
      setTimeout(() => {
        if (text) {
          setLogs(prev => [...prev, text]);
        }
        if (prog !== undefined) {
          setProgress(prog);
        }
        if (delay === 5200) {
          setTimeout(() => setIsRunning(false), 1000);
        }
      }, delay);
    });
  };

  const renderProgressBar = () => {
    const filled = '█'.repeat(Math.floor(progress / 10));
    const empty = '░'.repeat(10 - Math.floor(progress / 10));
    return `Progress: ${filled}${empty} ${progress}%`;
  };

  return (
    <section className="job-submission" data-testid="job-submission-section">
      <div className="container">
        <h2 className="section-title" data-testid="job-submission-title">Submit a Job</h2>
        <div className="terminal-panel" data-testid="terminal-panel">
          <div className="terminal-header">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
          </div>
          
          <div className="job-form">
            <div className="form-group">
              <label className="form-label" data-testid="job-type-label">Task Type</label>
              <select 
                className="form-select" 
                data-testid="job-type-select"
                value={selectedJob.value}
                onChange={(e) => setSelectedJob(jobTypes.find(j => j.value === e.target.value))}
                disabled={isRunning}
              >
                {jobTypes.map(job => (
                  <option key={job.value} value={job.value}>{job.label}</option>
                ))}
              </select>
            </div>

            <div className="job-estimate" data-testid="job-estimate">
              Estimated runtime: {selectedJob.time} · Estimated cost: ${selectedJob.cost}
            </div>

            <button 
              className="submit-job-button" 
              data-testid="submit-job-btn"
              onClick={simulateJob}
              disabled={isRunning}
            >
              {isRunning ? 'Running...' : 'Submit Job'}
            </button>
          </div>

          {logs.length > 0 && (
            <div className="terminal-output" data-testid="terminal-output">
              {logs.map((log, index) => (
                <div key={index} className="log-line" data-testid={`log-line-${index}`}>
                  <span className="log-prefix">[CampusCompute]</span>{' '}
                  <span className="log-content">{log}</span>
                </div>
              ))}
              {progress > 0 && progress < 100 && (
                <div className="log-line" data-testid="progress-bar-display">
                  <span className="log-prefix">[CampusCompute]</span>{' '}
                  <span className="log-content">{renderProgressBar()}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
