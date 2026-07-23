import React from 'react';

const ScanlineOverlay = () => (
  <>
    {/* CRT Scanlines */}
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)',
      pointerEvents: 'none',
      zIndex: 2,
    }} />
    {/* Corner Vignette */}
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.6) 100%)',
      pointerEvents: 'none',
      zIndex: 2,
    }} />
  </>
);

export default ScanlineOverlay;