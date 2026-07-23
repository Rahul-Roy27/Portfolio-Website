import React, { useState, useEffect } from 'react';
import { Zap, Terminal, Send, Download } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { useTerminal } from '../../context/TerminalContext';
import { portfolioData } from '../../data/portfolioData';

const TYPEWRITER_STRINGS = [
  'Aspiring Software Developer',
  'AI & ML Enthusiast',
  'Front-End Developer',
  'Problem Solver',
];

const useTypewriter = (strings, speed = 70, pause = 1800) => {
  const [text, setText] = useState('');
  const [idx, setIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx % strings.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setDeleting(false);
          setIdx(i => i + 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, idx, strings, speed, pause]);

  return text;
};

const Hero = () => {
  const { playClick } = useAudio();
  const { openTerminal } = useTerminal();
  const role = useTypewriter(TYPEWRITER_STRINGS);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 100 }}>
      <div className="parallax-slow" style={{ width: '100%', maxWidth: 900 }}>

        {/* Boot sequence */}
        {booted && (
          <>
            {/* Terminal Block 1 — whoami */}
            <div style={{ marginBottom: 32, animation: 'slideInUp 0.6s ease both' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text-dim)', marginBottom: 8 }}>
                <span className="text-primary">rahul</span>
                <span style={{ color: 'var(--color-text-muted)' }}>@</span>
                <span style={{ color: 'var(--color-accent)' }}>portfolio</span>
                <span style={{ color: 'var(--color-text-muted)' }}>:~$</span>
                <span style={{ marginLeft: 8, color: 'var(--color-text-muted)' }}>whoami</span>
              </div>

              {/* Main heading */}
              <h1 className="parallax-med" style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(36px, 6vw, 80px)',
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                marginBottom: 8,
              }}>
                <span className="glitch-wrapper" data-text="Rahul Roy">Rahul Roy</span>
              </h1>

              {/* Typewriter role */}
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(18px, 3vw, 28px)',
                fontWeight: 600,
                color: 'var(--color-primary)',
                textShadow: '0 0 20px var(--color-primary-glow)',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                minHeight: 40,
              }}>
                <span style={{ color: 'var(--color-text-muted)', marginRight: 6 }}>▸</span>
                {role}
                <span className="animate-blink" style={{
                  display: 'inline-block',
                  width: 3,
                  height: '1em',
                  background: 'var(--color-primary)',
                  marginLeft: 2,
                  verticalAlign: 'middle',
                }} />
              </div>
            </div>

            {/* Terminal Block 2 — current-focus */}
            <div className="glass" style={{
              padding: '16px 20px',
              marginBottom: 20,
              maxWidth: 580,
              animation: 'slideInUp 0.6s ease 0.15s both',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-dim)', marginBottom: 10 }}>
                <span className="text-primary">rahul</span>
                <span style={{ color: 'var(--color-text-muted)' }}>@portfolio:~$</span>
                <span style={{ marginLeft: 8, color: 'var(--color-text-muted)' }}>cat current-focus.txt</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {portfolioData.currentFocus.map((f, i) => (
                  <span key={i} className="tech-badge">{f}</span>
                ))}
              </div>
            </div>

            {/* Terminal Block 3 — status */}
            <div className="glass" style={{
              padding: '12px 20px',
              marginBottom: 40,
              maxWidth: 580,
              animation: 'slideInUp 0.6s ease 0.25s both',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-dim)', marginBottom: 8 }}>
                <span className="text-primary">rahul</span>
                <span style={{ color: 'var(--color-text-muted)' }}>@portfolio:~$</span>
                <span style={{ marginLeft: 8, color: 'var(--color-text-muted)' }}>status --check</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="status-dot" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-primary)', fontWeight: 700 }}>
                  {portfolioData.status}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              animation: 'slideInUp 0.6s ease 0.35s both',
            }}>
              <a href="#projects" className="btn-primary" onClick={playClick} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Zap size={13} /> EXPLORE_PROJECTS
              </a>
              <a href="/Rahul_Roy_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" onClick={playClick} style={{ display: 'flex', alignItems: 'center', gap: 6, borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>
                <Download size={13} /> DOWNLOAD_RESUME
              </a>
              <button onClick={() => { openTerminal(); playClick(); }} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Terminal size={13} /> OPEN_TERMINAL
              </button>
              <a href="#contact" className="btn-outline" onClick={playClick} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Send size={13} /> GET_IN_TOUCH
              </a>
            </div>

            {/* Stats bar */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 24,
              marginTop: 60,
              paddingTop: 32,
              borderTop: '1px solid var(--color-border)',
              animation: 'slideInUp 0.6s ease 0.5s both',
            }}>
              {portfolioData.stats.map((s, i) => (
                <div key={i}>
                  <div style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(22px, 3vw, 32px)',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                    textShadow: '0 0 12px var(--color-primary-glow)',
                  }}>{s.icon} {s.value}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)', letterSpacing: '0.1em' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Hero;