// Sample track data for the XCUE playlist builder demo

export const sampleTracks = [
  {
    id: 'track-1',
    title: 'Midnight Drive',
    artist: 'Electronic Dreams',
    bpm: 128,
    key: '4A',
    energy: 75,
    genre: 'Deep House',
    danceability: 82,
    valence: 65,
  },
  {
    id: 'track-2',
    title: 'Neon Lights',
    artist: 'Synth City',
    bpm: 126,
    key: '4B',
    energy: 70,
    genre: 'Synthwave',
    danceability: 78,
    valence: 70,
  },
  {
    id: 'track-3',
    title: 'Ocean Waves',
    artist: 'Deep Blue',
    bpm: 124,
    key: '11A',
    energy: 68,
    genre: 'Ambient House',
    danceability: 75,
    valence: 80,
  },
  {
    id: 'track-4',
    title: 'City Pulse',
    artist: 'Urban Groove',
    bpm: 132,
    key: '5A',
    energy: 85,
    genre: 'Tech House',
    danceability: 88,
    valence: 60,
  },
  {
    id: 'track-5',
    title: 'Solar Flare',
    artist: 'Cosmic Beats',
    bpm: 130,
    key: '12A',
    energy: 90,
    genre: 'Progressive House',
    danceability: 85,
    valence: 75,
  },
  {
    id: 'track-6',
    title: 'Digital Rain',
    artist: 'Matrix Sound',
    bpm: 125,
    key: '3A',
    energy: 72,
    genre: 'Minimal Techno',
    danceability: 80,
    valence: 55,
  },
  {
    id: 'track-7',
    title: 'Starlight',
    artist: 'Celestial Vibes',
    bpm: 127,
    key: '8A',
    energy: 78,
    genre: 'Melodic House',
    danceability: 83,
    valence: 85,
  },
  {
    id: 'track-8',
    title: 'Thunder Storm',
    artist: 'Electric Atmosphere',
    bpm: 134,
    key: '6A',
    energy: 92,
    genre: 'Electro House',
    danceability: 90,
    valence: 68,
  },
  {
    id: 'track-9',
    title: 'Desert Wind',
    artist: 'Sahara Sounds',
    bpm: 120,
    key: '9A',
    energy: 65,
    genre: 'Downtempo',
    danceability: 70,
    valence: 72,
  },
  {
    id: 'track-10',
    title: 'Quantum Leap',
    artist: 'Future Bass Co.',
    bpm: 140,
    key: '2A',
    energy: 95,
    genre: 'Future Bass',
    danceability: 92,
    valence: 80,
  },
  {
    id: 'track-11',
    title: 'Midnight Express',
    artist: 'Night Riders',
    bpm: 129,
    key: '7A',
    energy: 82,
    genre: 'Progressive Trance',
    danceability: 87,
    valence: 77,
  },
  {
    id: 'track-12',
    title: 'Crystal Cave',
    artist: 'Underground Echo',
    bpm: 122,
    key: '10A',
    energy: 69,
    genre: 'Ambient Dub',
    danceability: 73,
    valence: 78,
  },
];

// Key compatibility mapping (Camelot Wheel)
const keyCompatibility = {
  '1A': ['1A', '1B', '2A', '12A'],
  '2A': ['2A', '2B', '3A', '1A'],
  '3A': ['3A', '3B', '4A', '2A'],
  '4A': ['4A', '4B', '5A', '3A'],
  '5A': ['5A', '5B', '6A', '4A'],
  '6A': ['6A', '6B', '7A', '5A'],
  '7A': ['7A', '7B', '8A', '6A'],
  '8A': ['8A', '8B', '9A', '7A'],
  '9A': ['9A', '9B', '10A', '8A'],
  '10A': ['10A', '10B', '11A', '9A'],
  '11A': ['11A', '11B', '12A', '10A'],
  '12A': ['12A', '12B', '1A', '11A'],
  // Minor keys
  '1B': ['1B', '1A', '2B', '12B'],
  '2B': ['2B', '2A', '3B', '1B'],
  '3B': ['3B', '3A', '4B', '2B'],
  '4B': ['4B', '4A', '5B', '3B'],
  '5B': ['5B', '5A', '6B', '4B'],
  '6B': ['6B', '6A', '7B', '5B'],
  '7B': ['7B', '7A', '8B', '6B'],
  '8B': ['8B', '8A', '9B', '7B'],
  '9B': ['9B', '9A', '10B', '8B'],
  '10B': ['10B', '10A', '11B', '9B'],
  '11B': ['11B', '11A', '12B', '10B'],
  '12B': ['12B', '12A', '1B', '11B'],
};

// Generate AI suggestions with recommendation reasons
export function generateSuggestions(currentTrack, count = 4) {
  const compatibleKeys = keyCompatibility[currentTrack.key] || [];
  const bpmRange = 8; // BPM tolerance
  const energyRange = 15; // Energy tolerance

  // Filter tracks based on compatibility criteria
  let candidates = sampleTracks.filter(track => {
    if (track.id === currentTrack.id) return false;
    
    // Key compatibility
    const keyCompatible = compatibleKeys.includes(track.key);
    
    // BPM compatibility (within range)
    const bpmCompatible = Math.abs(track.bpm - currentTrack.bpm) <= bpmRange;
    
    // Energy flow (prefer gradual changes)
    const energyCompatible = Math.abs(track.energy - currentTrack.energy) <= energyRange;
    
    return keyCompatible || bpmCompatible || energyCompatible;
  });

  // If we don't have enough candidates, add some random ones
  if (candidates.length < count) {
    const remaining = sampleTracks.filter(track => 
      track.id !== currentTrack.id && 
      !candidates.some(c => c.id === track.id)
    );
    candidates = [...candidates, ...remaining.slice(0, count - candidates.length)];
  }

  // Score and sort candidates with recommendation reasons
  const scoredCandidates = candidates.map((track, index) => {
    let score = 0;
    let recommendationReason = 'ml'; // Default to ML recommendation
    
    // Determine recommendation reason based on track characteristics
    if (track.energy > 85 && track.danceability > 85) {
      recommendationReason = 'hit'; // High energy crowd pleaser
    } else if (Math.random() < 0.3) { // 30% chance for historical
      recommendationReason = 'historical'; // Based on DJ's history
    }
    
    // Key compatibility score
    if (keyCompatibility[currentTrack.key]?.includes(track.key)) {
      score += 30;
    }
    
    // BPM compatibility score
    const bpmDiff = Math.abs(track.bpm - currentTrack.bpm);
    score += Math.max(0, 20 - bpmDiff);
    
    // Energy flow score (prefer smooth transitions)
    const energyDiff = Math.abs(track.energy - currentTrack.energy);
    score += Math.max(0, 15 - energyDiff);
    
    // Genre diversity bonus
    if (track.genre !== currentTrack.genre) {
      score += 5;
    }
    
    // Adjust score based on recommendation reason
    if (recommendationReason === 'hit') score += 10;
    if (recommendationReason === 'historical') score += 15;
    
    return { 
      ...track, 
      compatibilityScore: score,
      recommendationReason 
    };
  });

  // Sort by compatibility score and return top suggestions
  return scoredCandidates
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
    .slice(0, count)
    .map(({ compatibilityScore, ...track }) => track);
}

// Generate transition analysis between two tracks
export function analyzeTransition(trackA, trackB) {
  const keyCompatible = keyCompatibility[trackA.key]?.includes(trackB.key) || false;
  const bpmDiff = Math.abs(trackB.bpm - trackA.bpm);
  const energyDiff = trackB.energy - trackA.energy;
  
  let difficulty = 'Easy';
  let suggestions = [];
  
  if (bpmDiff > 8) {
    difficulty = 'Medium';
    suggestions.push('Consider using a gradual BPM transition');
  }
  
  if (Math.abs(energyDiff) > 20) {
    difficulty = 'Hard';
    suggestions.push('Large energy gap - use breakdown or buildup');
  }
  
  if (!keyCompatible) {
    difficulty = difficulty === 'Easy' ? 'Medium' : 'Hard';
    suggestions.push('Key clash detected - consider harmonic mixing');
  }
  
  return {
    compatible: keyCompatible,
    bpmDifference: bpmDiff,
    energyChange: energyDiff,
    difficulty,
    suggestions,
  };
}