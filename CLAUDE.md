# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Flow prototype for the XCUE playlist builder system. It demonstrates a node-based interface where DJs can build playlists by selecting tracks in a horizontal decision tree format.

## Development Commands

```bash
# Navigate to the project directory
cd xcue-playlist-demo

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Key Components

- **PlaylistBuilder.jsx**: Main component managing the React Flow canvas and state
- **TrackNode.jsx**: Custom node component for displaying track information
- **mockData.js**: Sample track data and AI suggestion algorithms

### Key Features Implemented

1. **Horizontal Tree Layout**: Tracks are arranged horizontally with suggestions branching to the right
2. **AI Suggestions**: Algorithm generates compatible track suggestions based on BPM, key (Camelot wheel), and energy
3. **Interactive Selection**: Click on suggestion nodes to select them and generate new suggestions
4. **Visual Feedback**: Different node styles for start nodes, suggestions, and selected tracks
5. **Smooth Animations**: Animated edges and node transitions

### Data Structure

Tracks contain:
- Basic info (title, artist, BPM, key, genre)
- Audio features (energy, danceability, valence)
- Camelot key system for harmonic mixing
- Compatibility scoring algorithm

### React Flow Configuration

- Custom node types for track display
- Horizontal layout with 320px spacing
- Animated edges for suggestions
- MiniMap and controls for navigation

## XCUE System Context

This prototype is based on the XCUE DJ assistant specifications:
- **General Specs**: AI-powered DJ suggestions and crowd analysis
- **Storage Structure**: Track metadata and mix history storage
- **Prediction Algorithm**: RNN-based track suggestion system
- **Advanced Navigation**: Multi-dimensional playlist visualization

The prototype focuses on the core playlist building experience with AI suggestions arranged in a decision tree format.