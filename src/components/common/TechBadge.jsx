import React from 'react';

const TechBadge = ({ name, color }) => (
  <span className="tech-badge" style={color ? { color, borderColor: `${color}33`, background: `${color}10` } : {}}>
    {name}
  </span>
);

export default TechBadge;
