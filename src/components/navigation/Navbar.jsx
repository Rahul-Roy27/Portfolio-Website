import React, { useState, useEffect } from 'react';
import { Palette, Volume2, VolumeX, Terminal, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { useTerminal } from '../../context/TerminalContext';

const NAV_LINKS = [
  { label: 'ABOUT',    href: '#about' },
  { label: 'SKILLS',   href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EDUCATION',href: '#education' },
  { label: 'CONTACT',  href: '#contact' },
];

const THEMES = [
  { id: 'cyberpunk', label: '⚡ Cyberpunk' },
  { id: 'matrix',    label: '🟢 Matrix' },
  { id: 'synthwave', label: '🌸 Synthwave' },
  { id: 'obsidian',  label: '⬛ Obsidian' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { isMuted, toggleMute, playClick, playChime } = useAudio();
  const { openTerminal } = useTerminal();
  const [scrolled, setScrolled]         = useState(false);
  const [themeOpen, setThemeOpen]       = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [timeStr, setTimeStr]           = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' }) + ' IST');
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleTheme = (id) => {
    toggleTheme(id);
    playChime();
    setThemeOpen(false);
  };

  const handleNavClick = () => { playClick(); setMobileOpen(false); };

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        background: scrolled ? 'var(--color-surface)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
      }}>
        {/* Brand */}
        <a href="#hero" onClick={handleNavClick} style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 14,
          fontWeight: 700,
          color: 'var(--color-primary)',
          textDecoration: 'none',
          letterSpacing: '0.05em',
          flexShrink: 0,
          textShadow: '0 0 12px var(--color-primary-glow)',
        }}>
          RAHUL<span style={{ color: 'var(--color-text-muted)' }}>(</span>
          <span style={{ color: 'var(--color-accent)' }}>PORTFOLIO</span>
          <span style={{ color: 'var(--color-text-muted)' }}>)</span>~$
        </a>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Nav Links — Desktop */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', marginRight: 24 }}
             className="nav-links-desktop">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={handleNavClick} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--color-text-muted)',
              textDecoration: 'none',
              letterSpacing: '0.15em',
              transition: 'color 0.2s',
              padding: '4px 0',
              borderBottom: '1px solid transparent',
            }}
            onMouseEnter={e => {
              e.target.style.color = 'var(--color-primary)';
              e.target.style.borderBottomColor = 'var(--color-primary)';
            }}
            onMouseLeave={e => {
              e.target.style.color = 'var(--color-text-muted)';
              e.target.style.borderBottomColor = 'transparent';
            }}>
              ./{l.label}
            </a>
          ))}
        </div>

        {/* UTC Clock */}
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--color-text-dim)',
          marginRight: 16,
          display: window.innerWidth > 900 ? 'block' : 'none',
        }}>{timeStr}</span>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {/* Theme Picker */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setThemeOpen(o => !o); playClick(); }}
              style={{
                background: 'var(--color-primary-faint)',
                border: '1px solid var(--color-border)',
                borderRadius: 4,
                color: 'var(--color-primary)',
                padding: '6px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
              title="Switch Theme"
            >
              <Palette size={13} /> THEME
            </button>
            {themeOpen && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: 36,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border-bright)',
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                minWidth: 160,
                zIndex: 2000,
              }}>
                {THEMES.map(t => (
                  <button key={t.id} onClick={() => handleTheme(t.id)} style={{
                    display: 'block',
                    width: '100%',
                    padding: '10px 16px',
                    textAlign: 'left',
                    background: t.id === theme ? 'var(--color-primary-faint)' : 'transparent',
                    border: 'none',
                    color: t.id === theme ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    cursor: 'pointer',
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.target.style.background = 'var(--color-primary-faint)'; e.target.style.color = 'var(--color-primary)'; }}
                  onMouseLeave={e => { if (t.id !== theme) { e.target.style.background = 'transparent'; e.target.style.color = 'var(--color-text-muted)'; } }}>
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sound Toggle */}
          <button onClick={() => { toggleMute(); playClick(); }} title="Toggle Sound" style={{
            background: 'var(--color-primary-faint)',
            border: '1px solid var(--color-border)',
            borderRadius: 4,
            color: 'var(--color-primary)',
            padding: '6px 10px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            cursor: 'pointer',
          }}>
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          {/* CLI Button */}
          <button onClick={() => { openTerminal(); playClick(); }} title="Open Terminal (Ctrl+`)" style={{
            background: 'var(--color-primary)',
            border: 'none',
            borderRadius: 4,
            color: 'var(--color-bg)',
            padding: '6px 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.05em',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            boxShadow: '0 0 12px var(--color-primary-glow)',
          }}>
            <Terminal size={13} /> CLI
          </button>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(o => !o)} className="mobile-menu-btn" style={{
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: 4,
            color: 'var(--color-primary)',
            padding: '6px 10px',
            cursor: 'pointer',
            display: 'none',
            fontSize: 16,
          }}>☰</button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: 60, left: 0, right: 0,
          zIndex: 999,
          background: 'var(--color-surface)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--color-border)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={handleNavClick} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              color: 'var(--color-text-muted)',
              textDecoration: 'none',
              padding: '8px 0',
              borderBottom: '1px solid var(--color-border)',
            }}>./{l.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;