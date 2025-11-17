import React, { useState, useEffect } from 'react';
import './CrowdMetrics.css';

function CrowdMetrics() {
  // Simulated real-time crowd data
  const [metrics, setMetrics] = useState({
    peopleCount: 87,
    energy: 78,
    mood: 'Happy',
    engagement: 82,
    movement: 'High'
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        peopleCount: Math.max(0, prev.peopleCount + (Math.random() - 0.5) * 6),
        energy: Math.max(0, Math.min(100, prev.energy + (Math.random() - 0.5) * 8)),
        mood: ['Happy', 'Engaged', 'Excited', 'Energetic'][Math.floor(Math.random() * 4)],
        engagement: Math.max(0, Math.min(100, prev.engagement + (Math.random() - 0.5) * 10)),
        movement: ['Low', 'Medium', 'High', 'Intense'][Math.floor(Math.random() * 4)]
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getEnergyColor = (energy) => {
    const hue = (energy / 100) * 120;
    return `hsl(${hue}, 70%, 60%)`;
  };

  const getMoodColor = (mood) => {
    const moodColors = {
      'Happy': '#10b981',
      'Engaged': '#3b82f6', 
      'Excited': '#f59e0b',
      'Energetic': '#ef4444'
    };
    return moodColors[mood] || '#6366f1';
  };

  const getMovementIntensity = (movement) => {
    const intensities = { 'Low': 25, 'Medium': 50, 'High': 75, 'Intense': 100 };
    return intensities[movement] || 50;
  };

  return (
    <div className="crowd-metrics">
      <div className="crowd-metrics-header">
        <h3>CROWD ANALYSIS</h3>
        <div className="live-indicator">
          <div className="live-dot"></div>
          LIVE
        </div>
      </div>

      <div className="metrics-grid">
        {/* People Count */}
        <div className="metric-card people-count">
          <div className="metric-icon">👥</div>
          <div className="metric-value">{Math.round(metrics.peopleCount)}</div>
          <div className="metric-label">PEOPLE</div>
        </div>

        {/* Energy Level */}
        <div className="metric-card energy-level">
          <div className="metric-icon">⚡</div>
          <div className="metric-value" style={{ color: getEnergyColor(metrics.energy) }}>
            {Math.round(metrics.energy)}%
          </div>
          <div className="metric-label">ENERGY</div>
          <div className="energy-bar-mini">
            <div 
              className="energy-fill-mini"
              style={{ 
                width: `${metrics.energy}%`,
                backgroundColor: getEnergyColor(metrics.energy)
              }}
            />
          </div>
        </div>

        {/* Mood */}
        <div className="metric-card mood-indicator">
          <div className="metric-icon">😊</div>
          <div 
            className="metric-value mood-text"
            style={{ color: getMoodColor(metrics.mood) }}
          >
            {metrics.mood}
          </div>
          <div className="metric-label">MOOD</div>
        </div>

        {/* Engagement */}
        <div className="metric-card engagement-level">
          <div className="metric-icon">🎯</div>
          <div className="metric-value">{Math.round(metrics.engagement)}%</div>
          <div className="metric-label">ENGAGEMENT</div>
          <div className="engagement-ring">
            <svg viewBox="0 0 36 36" className="engagement-circle">
              <path
                className="engagement-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <path
                className="engagement-progress"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={getEnergyColor(metrics.engagement)}
                strokeWidth="2"
                strokeDasharray={`${metrics.engagement}, 100`}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Movement */}
        <div className="metric-card movement-intensity">
          <div className="metric-icon">💃</div>
          <div className="metric-value movement-text">{metrics.movement}</div>
          <div className="metric-label">MOVEMENT</div>
          <div className="movement-bars">
            {[1, 2, 3, 4].map(bar => (
              <div 
                key={bar}
                className={`movement-bar ${getMovementIntensity(metrics.movement) >= bar * 25 ? 'active' : ''}`}
                style={{ 
                  backgroundColor: getMovementIntensity(metrics.movement) >= bar * 25 
                    ? getEnergyColor(getMovementIntensity(metrics.movement)) 
                    : 'rgba(255,255,255,0.1)'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Real-time feedback indicator */}
      <div className="feedback-indicator">
        <div className="feedback-pulse" style={{ backgroundColor: getEnergyColor(metrics.energy) }}></div>
        Real-time crowd feedback active
      </div>
    </div>
  );
}

export default CrowdMetrics;