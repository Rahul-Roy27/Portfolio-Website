import React from 'react';
import { User, MapPin, Folder, Code, Bot, GitBranch } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';

const STAT_ICONS = { folder: <Folder size={22} />, code: <Code size={22} />, bot: <Bot size={22} />, github: <GitBranch size={22} /> };

const About = () => (
  <section id="about" className="section">
    <SectionHeading
      label="01. ABOUT"
      title="cat about.md"
      subtitle="// A snapshot of who I am, what I build, and how I think."
    />

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'start' }}>
      {/* Profile Card */}
      <GlassCard style={{ padding: 28 }}>
        {/* Crosshair Avatar */}
        <div style={{
          position: 'relative',
          width: 120, height: 120,
          margin: '0 auto 24px',
        }}>
          {/* Corner brackets */}
          {['topLeft','topRight','bottomLeft','bottomRight'].map((pos, i) => {
            const isTop    = i < 2;
            const isLeft   = i % 2 === 0;
            return (
              <div key={pos} style={{
                position: 'absolute',
                [isTop ? 'top' : 'bottom']: 0,
                [isLeft ? 'left' : 'right']: 0,
                width: 20, height: 20,
                borderTop:    isTop  ? '2px solid var(--color-primary)' : 'none',
                borderBottom: !isTop ? '2px solid var(--color-primary)' : 'none',
                borderLeft:   isLeft  ? '2px solid var(--color-primary)' : 'none',
                borderRight:  !isLeft ? '2px solid var(--color-primary)' : 'none',
              }} />
            );
          })}
          {/* Avatar circle */}
          <div style={{
            width: '100%', height: '100%',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-primary-faint), var(--color-accent-glow))',
            border: '2px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <img src="/Images/profile.jpg" alt="Rahul Roy" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1 }} onError={(e) => { e.target.style.display = 'none'; e.currentTarget.parentElement.innerHTML = '<div style="color:var(--color-primary);opacity:0.7"><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>' }} />
            {/* Scanning animation overlay */}
            <div className="profile-scan-line" />
            <div className="profile-scan-overlay" />
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 22, fontWeight: 800, color: 'var(--color-text)' }}>
            {portfolioData.name}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-primary)', marginTop: 4 }}>
            {portfolioData.title}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={11} /> {portfolioData.location}
          </div>
        </div>

        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
          {[
            { k: 'University', v: portfolioData.university },
            { k: 'Degree',     v: portfolioData.degree },
            { k: 'Grad Year',  v: portfolioData.graduationYear },
            { k: 'Email',      v: portfolioData.email },
          ].map(({ k, v }) => (
            <div key={k} style={{ display: 'flex', gap: 8, marginBottom: 8, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              <span style={{ color: 'var(--color-text-muted)', minWidth: 80 }}>{k}:</span>
              <span style={{ color: 'var(--color-text)', wordBreak: 'break-all' }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.entries(portfolioData.socials).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 10, padding: '4px 10px' }}>
              {name.toUpperCase()}
            </a>
          ))}
        </div>
      </GlassCard>

      {/* Bio & Stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Bio Terminal */}
        <GlassCard style={{ overflow: 'hidden' }}>
          <div className="terminal-chrome">
            <div className="terminal-dot dot-red" />
            <div className="terminal-dot dot-yellow" />
            <div className="terminal-dot dot-green" />
            <span className="terminal-title">rahul@portfolio — cat about.md</span>
          </div>
          <div style={{ padding: '16px 20px', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
            <span className="text-primary">→</span> {portfolioData.bio}
          </div>
        </GlassCard>

        {/* Stats Grid */}
        <div data-stagger data-reveal="fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {portfolioData.stats.map((s, i) => (
            <GlassCard key={i} style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'center', color: 'var(--color-primary)' }}>{STAT_ICONS[s.icon]}</div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 28,
                fontWeight: 800,
                color: 'var(--color-primary)',
                textShadow: '0 0 10px var(--color-primary-glow)',
              }}>{s.value}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-muted)', letterSpacing: '0.1em', marginTop: 2 }}>
                {s.label}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;