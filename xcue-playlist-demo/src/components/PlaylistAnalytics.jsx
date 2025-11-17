import React, { useState, useEffect } from 'react';
import './PlaylistAnalytics.css';

function PlaylistAnalytics({ playlistData: externalPlaylistData }) {
  // Use external playlist data if provided, otherwise use empty array
  const [playlistData, setPlaylistData] = useState(externalPlaylistData || []);

  const [selectedMetric, setSelectedMetric] = useState('energy');
  
  // Update internal state when external playlist data changes
  useEffect(() => {
    if (externalPlaylistData && externalPlaylistData.length > 0) {
      setPlaylistData(externalPlaylistData);
    }
  }, [externalPlaylistData]);

  const getMetricColor = (metric) => {
    switch(metric) {
      case 'tension': return '#ef4444';
      case 'tempo': return '#3b82f6';
      case 'energy': return '#10b981';
      case 'danceability': return '#f59e0b';
      default: return '#6366f1';
    }
  };

  const getMetricIcon = (metric) => {
    switch(metric) {
      case 'tension': return '⚡';
      case 'tempo': return '🎵';
      case 'energy': return '🔥';
      case 'danceability': return '💃';
      default: return '📊';
    }
  };

  const getMetricDescription = (metric) => {
    switch(metric) {
      case 'tension': return 'Build-up and release dynamics';
      case 'tempo': return 'BPM progression over time';
      case 'energy': return 'Overall track energy level';
      case 'danceability': return 'How danceable the track is';
      default: return 'Track metrics';
    }
  };

  const maxValue = playlistData.length > 0 
    ? Math.max(...playlistData.map(track => track[selectedMetric])) 
    : 100;
  const minValue = playlistData.length > 0 
    ? Math.min(...playlistData.map(track => track[selectedMetric])) 
    : 0;

  return (
    <div className="playlist-analytics">
      <div className="analytics-header">
        <h3>PLAYLIST ANALYTICS</h3>
        <div className="metric-selector">
          {['tension', 'tempo', 'energy', 'danceability'].map(metric => (
            <button
              key={metric}
              className={`metric-btn ${selectedMetric === metric ? 'active' : ''}`}
              onClick={() => setSelectedMetric(metric)}
              style={{
                backgroundColor: selectedMetric === metric ? getMetricColor(metric) : 'transparent',
                borderColor: getMetricColor(metric)
              }}
              title={getMetricDescription(metric)}
            >
              <span className="metric-btn-icon">{getMetricIcon(metric)}</span>
              <span className="metric-btn-label">{metric}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-background">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map(line => (
            <div 
              key={line}
              className="grid-line"
              style={{ bottom: `${line}%` }}
            >
              <span className="grid-label">{line}</span>
            </div>
          ))}
          
          {/* Chart area */}
          <div className="chart-area">
            {playlistData.length === 0 ? (
              <div className="empty-chart-message">
                <span className="empty-icon">📊</span>
                <span className="empty-text">Select tracks to see analytics</span>
              </div>
            ) : (
            <svg className="chart-svg" viewBox="0 0 500 80">
              {/* Line chart */}
              <defs>
                <linearGradient id={`gradient-${selectedMetric}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={getMetricColor(selectedMetric)} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={getMetricColor(selectedMetric)} stopOpacity="0.1" />
                </linearGradient>
              </defs>
              
              {/* Area under curve */}
              {playlistData.length > 1 && (
                <path
                  d={`M 0 80 ${playlistData.map((track, index) => 
                    `L ${(index / (playlistData.length - 1)) * 500} ${80 - (track[selectedMetric] / 100) * 80}`
                  ).join(' ')} L 500 80 Z`}
                  fill={`url(#gradient-${selectedMetric})`}
                  className="chart-area-fill"
                />
              )}
              
              {/* Line */}
              {playlistData.length > 1 && (
                <path
                  d={`M ${playlistData.map((track, index) => 
                    `${(index / (playlistData.length - 1)) * 500},${80 - (track[selectedMetric] / 100) * 80}`
                  ).join(' L ')}`}
                  stroke={getMetricColor(selectedMetric)}
                  strokeWidth="2"
                  fill="none"
                  className="chart-line"
                  style={{ filter: `drop-shadow(0 0 4px ${getMetricColor(selectedMetric)}40)` }}
                />
              )}
              
              {/* Data points */}
              {playlistData.map((track, index) => (
                <g key={track.id}>
                  <circle
                    cx={(index / Math.max(1, playlistData.length - 1)) * 500}
                    cy={80 - (track[selectedMetric] / 100) * 80}
                    r="3"
                    fill={getMetricColor(selectedMetric)}
                    className="chart-point"
                    style={{ filter: `drop-shadow(0 0 3px ${getMetricColor(selectedMetric)})` }}
                  />
                  <circle
                    cx={(index / Math.max(1, playlistData.length - 1)) * 500}
                    cy={80 - (track[selectedMetric] / 100) * 80}
                    r="6"
                    fill="transparent"
                    className="chart-point-hover"
                    data-track={track.title}
                    data-value={track[selectedMetric]}
                  />
                </g>
              ))}
            </svg>
            )}
          </div>
        </div>

        {/* Track labels */}
        <div className="track-labels">
          {playlistData.map((track, index) => (
            <div 
              key={track.id}
              className="track-label"
              style={{ left: `${(index / Math.max(1, playlistData.length - 1)) * 100}%` }}
            >
              <div className="track-position">{index + 1}</div>
              <div className="track-name">{track.title.substring(0, 12)}...</div>
              <div 
                className="track-value"
                style={{ color: getMetricColor(selectedMetric) }}
              >
                {selectedMetric === 'tempo' ? `${track[selectedMetric]} BPM` : `${Math.round(track[selectedMetric])}%`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="analytics-stats">
        <div className="stat-card">
          <div className="stat-label">AVG</div>
          <div 
            className="stat-value"
            style={{ color: getMetricColor(selectedMetric) }}
          >
            {playlistData.length > 0 ? (
              selectedMetric === 'tempo' 
                ? `${Math.round(playlistData.reduce((sum, track) => sum + track[selectedMetric], 0) / playlistData.length)} BPM`
                : `${Math.round(playlistData.reduce((sum, track) => sum + track[selectedMetric], 0) / playlistData.length)}%`
            ) : '--'}
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-label">RANGE</div>
          <div 
            className="stat-value"
            style={{ color: getMetricColor(selectedMetric) }}
          >
            {playlistData.length > 0 ? (
              selectedMetric === 'tempo' 
                ? `${Math.round(maxValue - minValue)} BPM`
                : `${Math.round(maxValue - minValue)}%`
            ) : '--'}
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-label">TREND</div>
          <div 
            className="stat-value trend-indicator"
            style={{ color: getMetricColor(selectedMetric) }}
          >
            {playlistData.length > 1 
              ? (playlistData[playlistData.length - 1][selectedMetric] > playlistData[0][selectedMetric] ? '📈' : '📉')
              : '➖'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaylistAnalytics;