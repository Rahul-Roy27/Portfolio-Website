import React, { useState } from 'react';

const NODE_COLORS = {
  input:   '#00ff88',
  process: '#0088ff',
  db:      '#ff007f',
  ai:      '#00f0ff',
  output:  '#ffaa00',
};

const NODE_ICONS = {
  input:   '→',
  process: '⚙',
  db:      '🗃',
  ai:      '🤖',
  output:  '◉',
};

const ArchitectureView = ({ project }) => {
  const [hovered, setHovered] = useState(null);

  if (!project?.architectureNodes) return null;

  const { architectureNodes: nodes, architectureEdges: edges, color } = project;

  const W = 700, H = 200;

  const getCoords = (node) => ({
    x: (node.x / 100) * W,
    y: (node.y / 100) * H,
  });

  return (
    <div style={{
      background: 'rgba(0,0,0,0.5)',
      borderRadius: 8,
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
      padding: 16,
    }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" style={{ display: 'block', maxHeight: 200 }}>
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={color || '#00ff88'} opacity="0.6" />
          </marker>
          <filter id="node-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges?.map(([fromId, toId], i) => {
          const from = nodes.find(n => n.id === fromId);
          const to   = nodes.find(n => n.id === toId);
          if (!from || !to) return null;
          const f = getCoords(from), t = getCoords(to);
          const mx = (f.x + t.x) / 2;
          return (
            <path key={i}
              d={`M ${f.x} ${f.y} C ${mx} ${f.y}, ${mx} ${t.y}, ${t.x} ${t.y}`}
              fill="none"
              stroke={color || '#00ff88'}
              strokeWidth="1.5"
              strokeOpacity="0.4"
              strokeDasharray="6 4"
              markerEnd="url(#arrowhead)"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const { x, y } = getCoords(node);
          const nodeColor = NODE_COLORS[node.type] || '#00ff88';
          const isHovered = hovered === node.id;
          return (
            <g key={node.id}
              transform={`translate(${x}, ${y})`}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle r={isHovered ? 22 : 18}
                fill={`${nodeColor}18`}
                stroke={nodeColor}
                strokeWidth={isHovered ? 2 : 1.5}
                filter={isHovered ? 'url(#node-glow)' : ''}
                style={{ transition: 'all 0.2s' }}
              />
              <text textAnchor="middle" dominantBaseline="central"
                fontSize={isHovered ? 14 : 12}
                fill={nodeColor}
                style={{ transition: 'all 0.2s', userSelect: 'none' }}>
                {NODE_ICONS[node.type]}
              </text>
              <text textAnchor="middle" y={28}
                fontSize={8}
                fill={isHovered ? nodeColor : '#888888'}
                style={{ transition: 'all 0.2s', userSelect: 'none' }}>
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, justifyContent: 'center' }}>
        {Object.entries(NODE_COLORS).map(([type, col]) => (
          <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: col }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)', textTransform: 'capitalize' }}>
              {type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArchitectureView;