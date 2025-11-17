import { Handle, Position } from 'reactflow';
import './TrackNode.css';

function TrackNode({ data, selected }) {
  const { 
    title, 
    artist, 
    bpm, 
    key, 
    energy,
    genre,
    isStartNode,
    isSuggestion,
    isSelected,
    isClicked,
    albumArt,
    recommendationReason = 'ml' // 'ml', 'hit', 'historical'
  } = data;

  // Camelot wheel color mapping for harmonic mixing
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

  // Energy level to color mapping
  const getEnergyColor = (energy) => {
    const hue = (energy / 100) * 120; // 0 = red, 120 = green
    return `hsl(${hue}, 70%, 60%)`;
  };

  // Genre to accent color mapping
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

  // Recommendation reason styling and icons
  const getRecommendationInfo = (reason) => {
    switch(reason) {
      case 'ml':
        return {
          icon: '🧠',
          label: 'AI Suggested',
          color: '#3b82f6',
          description: 'ML model recommendation'
        };
      case 'hit':
        return {
          icon: '🔥',
          label: 'Crowd Hit',
          color: '#ef4444', 
          description: 'Popular track for energy boost'
        };
      case 'historical':
        return {
          icon: '⏳',
          label: 'Your Style',
          color: '#f59e0b',
          description: 'Based on your history'
        };
      default:
        return {
          icon: '🎵',
          label: 'Suggested',
          color: '#6366f1',
          description: 'Recommended track'
        };
    }
  };

  const recInfo = getRecommendationInfo(recommendationReason);

  return (
    <div 
      className={`track-node ${isStartNode ? 'start-node' : ''} ${isSuggestion ? 'suggestion' : ''} ${isSelected ? 'selected' : ''} ${isClicked ? 'clicked' : ''}`}
      style={{
        borderColor: getGenreAccent(genre),
        boxShadow: isSuggestion 
          ? `0 8px 32px ${getGenreAccent(genre)}40, 0 0 0 1px ${getGenreAccent(genre)}60`
          : 'none'
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        className="handle-left"
        style={{ 
          visibility: isStartNode ? 'hidden' : 'visible',
          background: getKeyColor(key)
        }}
      />
      
      {/* Key indicator on top edge */}
      <div 
        className="key-indicator" 
        style={{ 
          background: `linear-gradient(90deg, ${getKeyColor(key)}, ${getKeyColor(key)}80)` 
        }}
      />

      {/* Recommendation reason marker */}
      {isSuggestion && (
        <div 
          className="recommendation-marker"
          style={{ backgroundColor: recInfo.color }}
          title={`${recInfo.label}: ${recInfo.description}`}
        >
          <span className="rec-icon">{recInfo.icon}</span>
          <span className="rec-label">{recInfo.label}</span>
        </div>
      )}
      
      <div className="track-content">
        <div className="album-art" style={{ 
          backgroundImage: albumArt ? `url(${albumArt})` : 'none',
          backgroundColor: albumArt ? 'transparent' : '#1a1a2e',
          borderColor: getKeyColor(key)
        }}>
          {!albumArt && <div className="placeholder-icon">🎵</div>}
          
          {/* BPM Badge */}
          <div className="bpm-badge" style={{ color: getEnergyColor(energy) }}>
            {bpm}
          </div>
        </div>
        
        <div className="track-info">
          <div className="track-title">{title}</div>
          <div className="track-artist">{artist}</div>
          
          <div className="track-metadata">
            <div className="key-display" style={{ 
              backgroundColor: getKeyColor(key),
              color: '#ffffff'
            }}>
              {key}
            </div>
            
            <div className="energy-bar">
              <div 
                className="energy-fill" 
                style={{ 
                  width: `${energy}%`,
                  background: `linear-gradient(90deg, ${getEnergyColor(energy)}, ${getEnergyColor(energy)}80)`
                }}
              />
            </div>
          </div>
          
          {genre && (
            <div 
              className="track-genre" 
              style={{ 
                color: getGenreAccent(genre),
                borderColor: getGenreAccent(genre)
              }}
            >
              {genre}
            </div>
          )}
        </div>
      </div>
      
      <Handle 
        type="source" 
        position={Position.Right} 
        className="handle-right"
        style={{ background: getKeyColor(key) }}
      />
    </div>
  );
}

export default TrackNode;