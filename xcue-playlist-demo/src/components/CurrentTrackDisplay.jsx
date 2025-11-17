import React from 'react';
import './CurrentTrackDisplay.css';

function CurrentTrackDisplay({ currentTrack }) {
  if (!currentTrack) return null;

  const { title, artist, bpm, key, energy, genre, albumArt, remainingTime = "2:45" } = currentTrack;

  // Same color functions from TrackNode
  const getKeyColor = (key) => {
    const keyColors = {
      '1A': '#FF6B6B', '2A': '#FF8E8E', '3A': '#FFB3B3', '4A': '#FFD3D3',
      '5A': '#FFAB91', '6A': '#FFC4A3', '7A': '#FFE0B2', '8A': '#FFF3C4',
      '9A': '#C8E6C9', '10A': '#A5D6A7', '11A': '#81C784', '12A': '#66BB6A',
      '1B': '#4FC3F7', '2B': '#42A5F5', '3B': '#2196F3', '4B': '#1E88E5',
      '5B': '#9C27B0', '6B': '#AB47BC', '7B': '#BA68C8', '8B': '#CE93D8',
      '9B': '#7986CB', '10B': '#5C6BC0', '11B': '#3F51B5', '12B': '#3949AB'
    };
    return keyColors[key] || '#64748b';
  };

  const getEnergyColor = (energy) => {
    const hue = (energy / 100) * 120;
    return `hsl(${hue}, 70%, 60%)`;
  };

  const getGenreAccent = (genre) => {
    const genreColors = {
      'House': '#7c3aed',
      'Techno': '#dc2626', 
      'Progressive': '#0891b2',
      'Deep House': '#059669',
      'Trance': '#c026d3',
      'Ambient': '#0d9488'
    };
    return genreColors[genre] || '#6366f1';
  };

  return (
    <div className="current-track-display" style={{ borderColor: getGenreAccent(genre) }}>
      <div className="now-playing-label">NOW PLAYING</div>
      
      <div 
        className="current-album-art" 
        style={{ 
          backgroundImage: albumArt ? `url(${albumArt})` : 'none',
          borderColor: getKeyColor(key)
        }}
      >
        {!albumArt && <div className="current-placeholder-icon">🎵</div>}
        
        {/* Key indicator overlay */}
        <div 
          className="current-key-overlay"
          style={{ backgroundColor: getKeyColor(key) }}
        >
          {key}
        </div>
      </div>
      
      <div className="current-track-info">
        <div className="current-track-title">{title}</div>
        <div className="current-track-artist">{artist}</div>
      </div>
      
      <div className="current-track-params">
        <div className="param-group">
          <span className="param-label">BPM</span>
          <span 
            className="param-value bpm-value"
            style={{ color: getEnergyColor(energy) }}
          >
            {bpm}
          </span>
        </div>
        
        <div className="param-group">
          <span className="param-label">KEY</span>
          <span 
            className="param-value key-value"
            style={{ 
              backgroundColor: getKeyColor(key),
              color: '#ffffff'
            }}
          >
            {key}
          </span>
        </div>
        
        <div className="param-group">
          <span className="param-label">ENERGY</span>
          <div className="current-energy-bar">
            <div 
              className="current-energy-fill"
              style={{ 
                width: `${energy}%`,
                backgroundColor: getEnergyColor(energy)
              }}
            />
          </div>
        </div>
      </div>
      
      <div 
        className="remaining-time" 
        style={{ color: getEnergyColor(energy) }}
      >
        {remainingTime}
      </div>
    </div>
  );
}

export default CurrentTrackDisplay;