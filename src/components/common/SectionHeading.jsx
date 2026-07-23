import React from 'react';

const SectionHeading = ({ label, title, subtitle }) => (
  <div style={{ marginBottom: 48 }}>
    {label && <div className="section-label">▸ {label}</div>}
    <h2 className="section-title">{title}</h2>
    {subtitle && (
      <p style={{ marginTop: 12, color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: 14, maxWidth: 560 }}>
        {subtitle}
      </p>
    )}
    <div className="section-divider" />
  </div>
);

export default SectionHeading;
