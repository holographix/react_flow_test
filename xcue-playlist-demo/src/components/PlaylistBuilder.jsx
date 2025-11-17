import React, { useState, useCallback } from 'react';
import { ReactFlowProvider } from 'reactflow';
import PlaylistFlow from './PlaylistFlow';
import CurrentTrackDisplay from './CurrentTrackDisplay';
import CrowdMetrics from './CrowdMetrics';
import PlaylistAnalytics from './PlaylistAnalytics';
import './PlaylistBuilder.css';

function PlaylistBuilder() {
  // Manage the selected playlist tracks
  const [playlistTracks, setPlaylistTracks] = useState([]);
  
  // Handle track selection from PlaylistFlow
  const handleTrackSelect = useCallback((track) => {
    console.log('Track selected:', track.title, track.id);
    setPlaylistTracks(prev => {
      // Check if track already exists in playlist (check by title and artist for duplicates)
      const exists = prev.some(t => t.id === track.id || (t.title === track.title && t.artist === track.artist));
      if (!exists) {
        // Add track with position index and calculate tension
        const position = prev.length;
        const tension = position === 0 ? 50 : 
          prev[position - 1].tension + (track.energy - prev[position - 1].energy) * 0.3;
        
        const newTrack = {
          ...track,
          position,
          tension: Math.max(0, Math.min(100, tension)),
          tempo: track.bpm, // Alias for chart
          danceability: track.danceability || 75 + (Math.random() * 20 - 10)
        };
        
        console.log('Adding track to playlist:', newTrack.title, 'Total tracks:', position + 1);
        return [...prev, newTrack];
      }
      console.log('Track already exists in playlist');
      return prev;
    });
  }, []);
  
  // Get the current track (last in playlist or mock data)
  const currentTrack = playlistTracks.length > 0 
    ? playlistTracks[playlistTracks.length - 1]
    : {
        title: "Frankie Goes To Hollywood",
        artist: "RELAX",
        bpm: 115,
        key: "9A",
        energy: 68,
        genre: "House",
        albumArt: null,
        remainingTime: "3:05"
      };

  return (
    <div className="playlist-builder">
      <div className="playlist-header">
        <h1>XCUE</h1>
        <p>AI-powered playlist builder for DJs</p>
      </div>
      
      <div className="flow-container">
        <ReactFlowProvider>
          <PlaylistFlow onTrackSelect={handleTrackSelect} />
        </ReactFlowProvider>
      </div>
      
      {/* XCUE UI Components */}
      <CurrentTrackDisplay currentTrack={currentTrack} />
      <CrowdMetrics />
      <PlaylistAnalytics playlistData={playlistTracks} />
    </div>
  );
}

export default PlaylistBuilder;