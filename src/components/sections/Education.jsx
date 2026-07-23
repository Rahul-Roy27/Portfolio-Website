import React from 'react';
import { GraduationCap, BookOpen, School, Award } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';

const TIMELINE = [
  {
    period: '2025 – 2029',
    title: 'B.Tech — Computer Science & Engineering (AI & ML)',
    institution: 'Geeta University, Panipat, Haryana',
    icon: 'grad',
    color: '#00ff88',
    details: [
      'Specialization: Artificial Intelligence & Machine Learning',
      'Status: Currently Pursuing (1st Year)',
      'Core Focus: Data Structures, Algorithms, Python, AI/ML fundamentals',
      'Building projects in web development and AI-powered applications',
    ],
    certs: [],
  },
  {
    period: '2025',
    title: 'Class 12 — Science (PCM)',
    institution: 'R.G.H.S.S., Kohima, Nagaland',
    icon: 'book',
    color: '#0088ff',
    details: [
      'Score: 83.8%',
      'Subjects: Physics, Chemistry, Mathematics',
      'Developed early interest in programming and web development',
    ],
    certs: [],
  },
  {
    period: 'Class 10',
    title: 'Secondary School Certificate',
    institution: 'R.G.H.S.S., Kohima, Nagaland',
    icon: 'school',
    color: '#ff007f',
    details: [
      'Score: 93%',
      'Strong academic foundation in Science and Mathematics',
    ],
    certs: [],
  },
];

const ICON_MAP = { grad: <GraduationCap size={20} />, book: <BookOpen size={20} />, school: <School size={20} /> };

const Education = () => (
  <section id="education" className="section">
    <SectionHeading
      label="05. EDUCATION"
      title="cat education.log"
      subtitle="// Academic journey and continuous learning milestones."
    />

    <div style={{ position: 'relative', paddingLeft: 32 }}>
      {/* Vertical timeline line */}
      <div style={{
        position: 'absolute',
        left: 8, top: 0, bottom: 0,
        width: 2,
        background: 'linear-gradient(180deg, var(--color-primary), var(--color-accent), transparent)',
        borderRadius: 2,
      }} />

      {TIMELINE.map((item, i) => (
        <div key={i} style={{ position: 'relative', marginBottom: 36 }}>
          {/* Timeline dot */}
          <div style={{
            position: 'absolute',
            left: -28, top: 20,
            width: 16, height: 16,
            borderRadius: '50%',
            background: item.color,
            border: '3px solid var(--color-bg)',
            boxShadow: `0 0 12px ${item.color}88`,
            zIndex: 2,
          }} />

          <GlassCard style={{ marginLeft: 12, overflow: 'hidden' }}>
            {/* Top bar */}
            <div style={{
              height: 4,
              background: `linear-gradient(90deg, ${item.color}, transparent)`,
            }} />

            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {ICON_MAP[item.icon]}
                    <h3 style={{
                      fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 700,
                      color: 'var(--color-text)',
                    }}>{item.title}</h3>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: item.color, marginTop: 4, marginLeft: 34 }}>
                    {item.institution}
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)',
                  background: 'var(--color-primary-faint)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 3, padding: '4px 10px',
                  alignSelf: 'flex-start',
                }}>{item.period}</div>
              </div>

              <div style={{ marginBottom: 14 }}>
                {item.details.map((d, j) => (
                  <div key={j} style={{ display: 'flex', gap: 8, marginBottom: 5, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    <span style={{ color: item.color, flexShrink: 0 }}>▸</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{d}</span>
                  </div>
                ))}
              </div>

              {item.certs.length > 0 && (
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)', marginBottom: 8, letterSpacing: '0.1em' }}>
                    CERTIFICATIONS:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {item.certs.map((c, j) => (
                       <span key={j} className="tech-badge" style={{ color: item.color, borderColor: `${item.color}44`, background: `${item.color}10`, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Award size={10} /> {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      ))}
    </div>
  </section>
);

export default Education;