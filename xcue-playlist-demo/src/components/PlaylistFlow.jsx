import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  MiniMap,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';

import TrackNode from './TrackNode';
import { sampleTracks, generateSuggestions } from '../data/mockData';

const nodeTypes = {
  track: TrackNode,
};

const HORIZONTAL_SPACING = 320;
const VERTICAL_SPACING = 120;

function PlaylistFlow({ onTrackSelect }) {
  const reactFlowInstance = useReactFlow();
  
  // Initial starting track
  const initialNodes = [
    {
      id: 'start-1',
      type: 'track',
      position: { x: 100, y: 300 },
      data: {
        ...sampleTracks[0],
        isStartNode: true,
      },
    },
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState([]);
  const [selectedTrackId, setSelectedTrackId] = useState('start-1');

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  // Helper function to remove all descendants of a node
  const removeNodeDescendants = useCallback((nodeId, currentNodes, currentEdges) => {
    let nodesToRemove = new Set();
    let edgesToCheck = [...currentEdges];
    
    // Find all direct children
    let directChildren = edgesToCheck
      .filter(e => e.source === nodeId)
      .map(e => e.target);
    
    // Recursively find all descendants
    const findDescendants = (parentIds) => {
      const children = edgesToCheck
        .filter(e => parentIds.includes(e.source))
        .map(e => e.target);
      
      if (children.length > 0) {
        children.forEach(childId => nodesToRemove.add(childId));
        findDescendants(children);
      }
    };
    
    if (directChildren.length > 0) {
      directChildren.forEach(childId => nodesToRemove.add(childId));
      findDescendants(directChildren);
    }
    
    // Filter out descendants
    const filteredNodes = currentNodes.filter(n => !nodesToRemove.has(n.id));
    const filteredEdges = currentEdges.filter(e => 
      !nodesToRemove.has(e.source) && !nodesToRemove.has(e.target)
    );
    
    return { filteredNodes, filteredEdges };
  }, []);

  // Generate suggestions for a track
  const generateSuggestionsForTrack = useCallback((trackId) => {
    const track = nodes.find(n => n.id === trackId);
    if (!track) return;

    // Check if this track already has outgoing connections (branches)
    const outgoingEdges = edges.filter(e => e.source === trackId);
    
    if (outgoingEdges.length > 0) {
      // Get all target nodes
      const outgoingTargets = outgoingEdges
        .map(e => nodes.find(n => n.id === e.target))
        .filter(Boolean);
      
      // Check if any targets are selected/clicked (non-suggestions)
      const hasSelectedChildren = outgoingTargets.some(target => 
        !target.data.isSuggestion || target.data.isClicked
      );
      
      if (hasSelectedChildren) {
        // Has selected branches - don't allow new suggestions
        console.log('Cannot generate suggestions: track has selected children');
        return;
      } else {
        // Only has suggestion children - remove them and create new ones
        const { filteredNodes, filteredEdges } = removeNodeDescendants(trackId, nodes, edges);
        setNodes(filteredNodes);
        setEdges(filteredEdges);
      }
    }

    // Generate new suggestions
    const suggestions = generateSuggestions(track.data, 4);
    const suggestionNodes = suggestions.map((suggestion, index) => ({
      id: `suggestion-${trackId}-${Date.now()}-${index}`,
      type: 'track',
      position: {
        x: track.position.x + HORIZONTAL_SPACING,
        y: track.position.y + (index - 1.5) * VERTICAL_SPACING,
      },
      data: {
        ...suggestion,
        isSuggestion: true,
      },
    }));

    // Create edges from selected track to suggestions
    const suggestionEdges = suggestionNodes.map((suggestionNode, index) => ({
      id: `edge-${trackId}-${suggestionNode.id}`,
      source: trackId,
      target: suggestionNode.id,
      type: 'smoothstep',
      style: { 
        stroke: '#10b981', 
        strokeWidth: 3,
        opacity: 0,
        strokeDasharray: '8,4',
        filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.4))',
      },
      animated: false, // We'll handle animation with CSS
      data: {
        animationDelay: index * 150, // Stagger the animations
      },
    }));

    // Update nodes and edges
    setNodes((prevNodes) => [...prevNodes, ...suggestionNodes]);
    setEdges((prevEdges) => [...prevEdges, ...suggestionEdges]);

    // Center the view on the new suggestions for better visibility
    setTimeout(() => {
      if (suggestionNodes.length > 0) {
        // Calculate the center point of the new suggestions
        const centerX = suggestionNodes.reduce((sum, node) => sum + node.position.x, 0) / suggestionNodes.length;
        const centerY = suggestionNodes.reduce((sum, node) => sum + node.position.y, 0) / suggestionNodes.length;
        
        // Pan to center the new suggestions with some offset to show the source track
        reactFlowInstance.setCenter(centerX - 150, centerY, {
          zoom: 0.8, // Comfortable zoom level to see context
          duration: 600
        });
      }
    }, 100);
  }, [nodes, edges, reactFlowInstance]);

  // Handle track selection
  const onNodeClick = useCallback((event, node) => {
    if (node.data.isSuggestion) {
      // Find the source track (parent) of this suggestion
      const parentEdge = edges.find(e => e.target === node.id);
      const parentTrackId = parentEdge?.source;
      
      // If clicking on a different suggestion than the last selected one, 
      // remove all descendants of previously selected tracks at the same level
      const currentLevelSuggestions = edges
        .filter(e => e.source === parentTrackId)
        .map(e => e.target);
      
      // Find any previously clicked suggestions at this level
      const previouslyClickedAtLevel = currentLevelSuggestions
        .map(suggestionId => nodes.find(n => n.id === suggestionId))
        .filter(n => n && n.data.isClicked);
      
      let updatedNodes = [...nodes];
      let updatedEdges = [...edges];
      
      // Remove descendants of previously clicked suggestions at this level
      // and revert them back to suggestion style
      for (const prevClicked of previouslyClickedAtLevel) {
        if (prevClicked.id !== node.id) {
          const { filteredNodes, filteredEdges } = removeNodeDescendants(
            prevClicked.id, updatedNodes, updatedEdges
          );
          updatedNodes = filteredNodes;
          updatedEdges = filteredEdges;
          
          // Revert the previously clicked node back to suggestion style
          updatedNodes = updatedNodes.map(n => {
            if (n.id === prevClicked.id) {
              return {
                ...n,
                data: {
                  ...n.data,
                  isSuggestion: true,
                  isSelected: false,
                  isClicked: false,
                },
              };
            }
            return n;
          });
        }
      }
      
      // Convert suggestion to selected track
      updatedNodes = updatedNodes.map(n => {
        if (n.id === node.id) {
          return {
            ...n,
            data: {
              ...n.data,
              isSuggestion: false,
              isSelected: true,
              isClicked: true,
            },
          };
        } else {
          return {
            ...n,
            data: {
              ...n.data,
              isSelected: false,
            },
          };
        }
      });

      setNodes(updatedNodes);
      setEdges(updatedEdges);
      setSelectedTrackId(node.id);
      
      // Notify parent component about track selection
      if (onTrackSelect) {
        onTrackSelect(node.data);
      }
      
      // Generate new suggestions for the selected track
      setTimeout(() => generateSuggestionsForTrack(node.id), 100);
    } else {
      // Select existing track and generate suggestions (only if allowed)
      const outgoingEdges = edges.filter(e => e.source === node.id);
      const hasClickedChildren = outgoingEdges.some(e => {
        const target = nodes.find(n => n.id === e.target);
        return target && (!target.data.isSuggestion || target.data.isClicked);
      });
      
      if (hasClickedChildren) {
        // Cannot generate suggestions - track has selected children
        console.log('Cannot select: track has clicked children');
        return;
      }
      
      const updatedNodes = nodes.map(n => ({
        ...n,
        data: {
          ...n.data,
          isSelected: n.id === node.id,
          isClicked: n.data.isClicked || n.id === node.id,
        },
      }));
      
      setNodes(updatedNodes);
      setSelectedTrackId(node.id);
      generateSuggestionsForTrack(node.id);
    }
  }, [nodes, edges, generateSuggestionsForTrack, removeNodeDescendants]);

  // Initialize with suggestions for the starting track
  React.useEffect(() => {
    // Add the initial track to playlist
    if (onTrackSelect && initialNodes[0]) {
      onTrackSelect(initialNodes[0].data);
    }
    generateSuggestionsForTrack('start-1');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const minimapStyle = {
    height: 120,
    background: '#1e293b',
  };

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={onNodeClick}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 50 }}
    >
      <Controls />
      <MiniMap style={minimapStyle} />
      <Background color="#4b5563" gap={20} />
    </ReactFlow>
  );
}

export default PlaylistFlow;