import React, { useState, useEffect } from 'react';
import { Clock, MapPin } from 'lucide-react';

const Footer = () => {
  const [timeStr, setTimeStr] = useState('');
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const now = new Date();
      const datePart = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
      const timePart = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' });
      setTimeStr(`${datePart} ${timePart} IST`);
      setUptime(Math.floor((Date.now() - start) / 1000));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{
      position: 'relative',
      zIndex: 10,
      borderTop: '1px solid var(--color-border)',
      background: 'var(--color-surface)',
      backdropFilter: 'blur(20px)',
      padding: '16px 24px',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}>
        {/* Brand */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-muted)' }}>
          <span style={{ color: 'var(--color-primary)' }}>RAHUL(PORTFOLIO)</span>~$ v1.0.0
        </div>

        {/* Telemetry */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center',
          fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-dim)',
        }}>
          <span><span className="status-dot" style={{ width: 6, height: 6 }} /> ONLINE</span>
          <span>⏱ UPTIME: {uptime}s</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {timeStr}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={11} /> India</span>
        </div>

        {/* Scroll top */}
        <button onClick={scrollTop} style={{
          background: 'var(--color-primary-faint)',
          border: '1px solid var(--color-border)',
          borderRadius: 4,
          color: 'var(--color-primary)',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          padding: '6px 12px',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.boxShadow = 'var(--glow-sm)'; }}
        onMouseLeave={e => { e.target.style.borderColor = 'var(--color-border)'; e.target.style.boxShadow = 'none'; }}>
          ↑ TOP
        </button>
      </div>

      <div style={{
        maxWidth: 1280, margin: '12px auto 0',
        paddingTop: 12, borderTop: '1px solid var(--color-border)',
        textAlign: 'center',
        fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)',
      }}>
        © 2026 Rahul Roy — Built with React + Vite
      </div>
    </footer>
  );
};

export default Footer;