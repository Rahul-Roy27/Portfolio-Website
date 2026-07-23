import React, { useState } from 'react';
import { Code, Layout, Bot, Wrench } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';
import { skillsData } from '../../data/skillsData';

const ICON_MAP = {
  code:   <Code   size={14} />,
  layout: <Layout size={14} />,
  bot:    <Bot    size={14} />,
  wrench: <Wrench size={14} />,
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);
  const cat = skillsData[activeTab];

  return (
    <section id="skills" className="section">
      <SectionHeading
        label="02. SKILLS"
        title="skills --list"
        subtitle="// Technologies and tools I work with."
      />

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
        {skillsData.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`filter-btn ${activeTab === i ? 'active' : ''}`}
            style={{
              borderColor: activeTab === i ? cat.color : undefined,
              color: activeTab === i ? cat.color : undefined,
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            {ICON_MAP[cat.icon]} {cat.category.split(' ')[0].toUpperCase()}
          </button>
        ))}
      </div>

      <GlassCard style={{ overflow: 'hidden' }}>
        {/* Terminal chrome bar */}
        <div className="terminal-chrome">
          <div className="terminal-dot dot-red" />
          <div className="terminal-dot dot-yellow" />
          <div className="terminal-dot dot-green" />
          <span className="terminal-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{ICON_MAP[cat.icon]} {cat.category}</span>
        </div>

        {/* Skill badges grid */}
        <div style={{ padding: '28px 32px' }}>
          <div data-stagger data-reveal="fade" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {cat.skills.map((s, i) => (
              <span
                key={i}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: cat.color,
                  background: `${cat.color}14`,
                  border: `1px solid ${cat.color}40`,
                  borderRadius: 6,
                  padding: '8px 16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'all 0.2s',
                  cursor: 'default',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${cat.color}28`;
                  e.currentTarget.style.borderColor = cat.color;
                  e.currentTarget.style.boxShadow = `0 0 12px ${cat.color}40`;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = `${cat.color}14`;
                  e.currentTarget.style.borderColor = `${cat.color}40`;
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span style={{ opacity: 0.7, fontSize: 11 }}>▸</span>
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* All skills pill cloud */}
      <div style={{ marginTop: 32 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--color-text-dim)',
          letterSpacing: '0.1em',
          marginBottom: 12,
        }}>
          ALL TECHNOLOGIES:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {skillsData.flatMap(c => c.skills.map(s => ({ name: s.name, color: c.color }))).map((item, i) => (
            <span
              key={i}
              className="tech-badge"
              style={{ fontSize: 10, color: item.color, borderColor: `${item.color}44`, background: `${item.color}10` }}
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;