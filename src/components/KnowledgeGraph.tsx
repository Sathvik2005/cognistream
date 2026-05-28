import React, { useState, useEffect } from "react";
import {
  Brain,
  Compass,
  Sparkles,
  ArrowRight,
  Maximize,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Award,
  Layers,
  HelpCircle
} from "lucide-react";
import { ScreenType, GraphNode, GraphEdge } from "../types";
import { INITIAL_NODES, INITIAL_EDGES } from "../data";

interface KnowledgeGraphProps {
  setScreen: (screen: ScreenType) => void;
  activeNodeId?: string;
  setActiveNodeId?: (id: string) => void;
}

export const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ 
  setScreen,
  activeNodeId,
  setActiveNodeId
}) => {
  const [nodes, setNodes] = useState<GraphNode[]>(INITIAL_NODES);
  const [edges, setEdges] = useState<GraphEdge[]>(INITIAL_EDGES);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(activeNodeId || "entanglement");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Sync selection if jumped from global Cmd+K search bar
  useEffect(() => {
    if (activeNodeId) {
      setSelectedNodeId(activeNodeId);
    }
  }, [activeNodeId]);

  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    if (setActiveNodeId) {
      setActiveNodeId(nodeId);
    }
  };

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  // Prerequisites finder
  const prerequisites = edges
    .filter((e) => e.target === selectedNodeId)
    .map((e) => {
      const parentNode = nodes.find((n) => n.id === e.source);
      return parentNode ? parentNode.label : e.source;
    });

  // Derived descendants children
  const postrequisites = edges
    .filter((e) => e.source === selectedNodeId)
    .map((e) => {
      const childNode = nodes.find((n) => n.id === e.target);
      return childNode ? childNode.label : e.target;
    });

  const zoomLevelIn = () => {
    setZoomScale((z) => Math.min(z + 0.15, 1.8));
  };

  const zoomLevelOut = () => {
    setZoomScale((z) => Math.max(z - 0.15, 0.6));
  };

  const resetView = () => {
    setZoomScale(1.0);
    setDragOffset({ x: 0, y: 0 });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Header toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            Interactive Node Topology
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 tracking-tight flex items-center">
            Knowledge Graph Explorer
          </h2>
        </div>

        {/* Zoom logs */}
        <div className="flex items-center space-x-1 font-mono text-[10px] bg-slate-100 border border-slate-200 p-2 rounded-xl text-slate-500">
          <span>Simulation Scale:</span>
          <span className="text-blue-600 font-bold">{Math.round(zoomScale * 100)}%</span>
        </div>
      </div>

      {/* Main Graph Grid (Left: Map container, Right: detail dashboard panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Interactive SVG Node Map Container (Col span 8) */}
        <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px] p-4 group shadow-sm animate-fade-in">
          
          <div className="absolute top-4 left-4 z-10 text-[10px] text-slate-550 font-bold uppercase tracking-widest pl-2.5 border-l-2 border-blue-500 bg-white/70 backdrop-blur-xs p-1.5 rounded shadow-3xs">
            SVG Coordinate Map Viewport
          </div>

          {/* Core Interactive Coordinate map Canvas */}
          <div className="flex-1 w-full relative flex items-center justify-center p-4">
            
            <svg
              className="w-full h-80 select-none cursor-grab active:cursor-grabbing transition-transform duration-300"
              style={{
                transform: `scale(${zoomScale}) translate(${dragOffset.x}px, ${dragOffset.y}px)`,
              }}
            >
              {/* Lines drawing links coordinates prior to circles to keep clean indices overlap */}
              {edges.map((edge, i) => {
                const sourceNode = nodes.find((n) => n.id === edge.source);
                const targetNode = nodes.find((n) => n.id === edge.target);

                if (!sourceNode || !targetNode) return null;

                const isEdgeRelevant = edge.source === selectedNodeId || edge.target === selectedNodeId;

                return (
                  <line
                    key={i}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    className={`stroke-2 transition-colors duration-500 ${
                      isEdgeRelevant ? "stroke-blue-500 shadow-md" : "stroke-slate-200"
                    }`}
                  />
                );
              })}

              {/* Node Circle Targets */}
              {nodes.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const isHovered = node.id === hoveredNodeId;
                
                // Color mapping depending on category
                let nodeColor = "fill-white stroke-slate-300 hover:stroke-blue-400";
                if (isSelected) {
                  nodeColor = "fill-blue-50 stroke-blue-500 shadow-lg cursor-pointer";
                } else if (node.mastery > 80) {
                  nodeColor = "fill-emerald-50 stroke-emerald-500 cursor-pointer animate-pulse";
                } else if (node.mastery > 50) {
                  nodeColor = "fill-sky-50 stroke-sky-500 cursor-pointer";
                }

                return (
                  <g
                    key={node.id}
                    onClick={() => handleNodeSelect(node.id)}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    className="cursor-pointer group"
                  >
                    {/* Pulsing ring outer shell circles if selected or hovered */}
                    {(isSelected || isHovered) && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.size + (isHovered ? 9 : 6)}
                        className={`fill-none pointer-events-none transition-all duration-300 ${
                          isSelected
                            ? "stroke-blue-500/30 stroke-[1.5] animate-[ping_2s_infinite]"
                            : "stroke-emerald-400/25 stroke-[1.5] animate-pulse"
                        }`}
                      />
                    )}

                    {/* Subtle outer glowing backing ring */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.size + 4}
                      className="fill-none stroke-blue-400/10 dark:stroke-indigo-500/10 stroke-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? node.size + 2.5 : node.size}
                      className={`${nodeColor} stroke-2 transition-all duration-300 transform origin-center`}
                    />
                    
                    {/* Node Text Label inside SVG viewport */}
                    <text
                      x={node.x}
                      y={node.y + 3}
                      className={`text-[8.5px] font-mono select-none pointer-events-none text-center transition-all duration-300 ${
                        isSelected 
                          ? "fill-blue-700 font-extrabold" 
                          : isHovered
                          ? "fill-blue-600 font-bold"
                          : "fill-slate-550 dark:fill-slate-350"
                      }`}
                      textAnchor="middle"
                    >
                      {node.label.substring(0, 10)}
                    </text>
                  </g>
                );
              })}
            </svg>

          </div>

          {/* Viewport Scale Control panel keys at bottom */}
          <div className="absolute bottom-4 left-4 z-10 flex space-x-1.5 bg-white border border-slate-200 p-1.5 rounded-xl shadow-y-sm">
            <button
              onClick={zoomLevelIn}
              className="p-2 hover:bg-slate-50 hover:text-slate-800 rounded text-slate-400 cursor-pointer"
              title="Zoom in viewport"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={zoomLevelOut}
              className="p-2 hover:bg-slate-50 hover:text-slate-800 rounded text-slate-400 cursor-pointer"
              title="Zoom out viewport"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={resetView}
              className="p-2 hover:bg-slate-50 hover:text-slate-800 rounded text-[10px] text-slate-500 font-bold tracking-tight px-2.5 cursor-pointer"
              title="Zoom fit reset coordinates"
            >
              Reset view
            </button>
          </div>

        </div>

        {/* Right Side: Selected concept profile panel (Col span 4) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left space-y-6 shadow-sm">
          <div className="space-y-4">
            
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[9px] uppercase tracking-wider font-bold text-blue-700 font-mono">
                Category: {activeNode.category}
              </span>
              <h3 className="font-display font-bold text-base text-slate-900 tracking-tight mt-1">
                {activeNode.label}
              </h3>
            </div>

            {/* Mastery Score Progress bar */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Calculated Mastery Strength</span>
                <span className="text-blue-600 font-bold">{activeNode.mastery}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                  style={{ width: `${activeNode.mastery}%` }}
                />
              </div>
            </div>

            {/* Star mastery logs */}
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-slate-450 font-medium">Mastery Standard Rating:</span>
              <div className="flex text-amber-500 text-[10px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>{i < Math.round((activeNode.mastery / 100) * 5) ? "★" : "☆"}</span>
                ))}
              </div>
            </div>

            {/* Prerequisites dependencies listing */}
            <div className="space-y-3 pt-2 text-xs border-t border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Immediate Prerequisites
                </span>
                {prerequisites.length === 0 ? (
                  <span className="text-[11px] text-slate-400 italic font-sans">None - starting point entry node</span>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {prerequisites.map((prereq, index) => (
                      <span key={index} className="px-2 py-0.5 rounded bg-slate-50 text-slate-600 text-[10px] border border-slate-200 font-semibold shadow-3xs">
                        🔗 {prereq}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Related Downstream Concepts
                </span>
                {postrequisites.length === 0 ? (
                  <span className="text-[11px] text-slate-400 italic font-sans">None - termination branch concept</span>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {postrequisites.map((post, index) => (
                      <span key={index} className="px-2 py-0.5 rounded bg-blue-50/70 text-blue-705 text-[10px] border border-blue-150 font-semibold shadow-3xs">
                        ⚙️ {post}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Action triggers */}
          <div className="space-y-2 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                // If they clicked Quantum physics concepts, send them to our dedicated topic card!
                setScreen("topic-deep-dive");
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1 shadow-3xs cursor-pointer"
            >
              <span>Begin Lesson Deep-Dive</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
            <button
              onClick={() => {
                setScreen("quiz");
              }}
              className="w-full text-center py-2.5 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-slate-600 font-bold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer"
            >
              Examine This Branch Quiz
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
