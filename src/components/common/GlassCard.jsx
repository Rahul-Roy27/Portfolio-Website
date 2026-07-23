import React from 'react';

const GlassCard = ({ children, className = '', style = {}, hover = true, glow = false, onClick }) => (
  <div
    onClick={onClick}
    className={`glass ${glow ? 'animate-pulse-glow' : ''} ${className}`}
    style={{
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
      ...style,
    }}
  >
    {children}
  </div>
);

export default GlassCard;
