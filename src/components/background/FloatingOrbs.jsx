import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const THEME_ORBS = {
  cyberpunk: [
    { color: '#00ff88', size: 500, x: '-10%', y: '-10%', delay: '0s', dur: '14s', opacity: 0.12 },
    { color: '#0088ff', size: 400, x: '70%',  y: '60%',  delay: '4s', dur: '18s', opacity: 0.10 },
    { color: '#00ff88', size: 300, x: '40%',  y: '80%',  delay: '8s', dur: '12s', opacity: 0.08 },
  ],
  matrix: [
    { color: '#00ff41', size: 500, x: '-5%',  y: '0%',   delay: '0s', dur: '16s', opacity: 0.11 },
    { color: '#39ff14', size: 380, x: '65%',  y: '55%',  delay: '5s', dur: '20s', opacity: 0.09 },
    { color: '#00cc34', size: 280, x: '35%',  y: '75%',  delay: '9s', dur: '13s', opacity: 0.07 },
  ],
  synthwave: [
    { color: '#ff007f', size: 480, x: '-8%',  y: '-5%',  delay: '0s', dur: '15s', opacity: 0.13 },
    { color: '#00f0ff', size: 400, x: '72%',  y: '62%',  delay: '6s', dur: '19s', opacity: 0.11 },
    { color: '#8800ff', size: 350, x: '42%',  y: '80%',  delay: '3s', dur: '11s', opacity: 0.09 },
  ],
  obsidian: [
    { color: '#888888', size: 450, x: '-10%', y: '-8%',  delay: '0s', dur: '18s', opacity: 0.07 },
    { color: '#555555', size: 380, x: '68%',  y: '58%',  delay: '7s', dur: '22s', opacity: 0.05 },
    { color: '#aaaaaa', size: 300, x: '38%',  y: '78%',  delay: '4s', dur: '14s', opacity: 0.04 },
  ],
};

const FloatingOrbs = () => {
  const { theme } = useTheme();
  const orbs = THEME_ORBS[theme] || THEME_ORBS.cyberpunk;

  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {orbs.map((orb, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: orb.x,
          top: orb.y,
          width: orb.size,
          height: orb.size,
          borderRadius: '50%',
          background: orb.color,
          filter: 'blur(90px)',
          opacity: orb.opacity,
          animation: `float ${orb.dur} ease-in-out ${orb.delay} infinite`,
          transform: 'translate(-50%, -50%)',
        }} />
      ))}
    </div>
  );
};

export default FloatingOrbs;