import React, { useState } from 'react';
import { BarChart2, GitBranch, X } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';
import TechBadge from '../common/TechBadge';
import ArchitectureView from './ArchitectureView';
import Tilt3D from '../common/Tilt3D';
import { projectsData } from '../../data/projectsData';

const FILTERS = ['ALL', 'AI/ML', 'Full-Stack'];

const ProjectCard = ({ project, onDetails }) => (
  <GlassCard style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
    {/* Terminal chrome */}
    <div className="terminal-chrome">
      <div className="terminal-dot dot-red" />
      <div className="terminal-dot dot-yellow" />
      <div className="terminal-dot dot-green" />
      <span className="terminal-title">{project.filename}</span>
    </div>

    {/* Preview bar */}
    <div style={{
      height: 6,
      background: `linear-gradient(90deg, ${project.color}, transparent)`,
      boxShadow: `0 0 12px ${project.color}55`,
    }} />

    <div style={{ padding: '20px 20px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Category badge */}
      <span style={{
        alignSelf: 'flex-start',
        fontFamily: 'var(--font-mono)', fontSize: 10,
        color: project.color,
        background: `${project.color}15`,
        border: `1px solid ${project.color}44`,
        borderRadius: 2, padding: '2px 8px',
        marginBottom: 10, letterSpacing: '0.1em',
      }}>{project.category}</span>

      <h3 style={{
        fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 700,
        color: 'var(--color-text)', marginBottom: 8,
      }}>{project.title}</h3>

      <p style={{
        fontFamily: 'var(--font-mono)', fontSize: 12,
        color: 'var(--color-text-muted)', lineHeight: 1.7,
        marginBottom: 16, flex: 1,
      }}>{project.tagline}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
        {project.tech.slice(0, 5).map((t, i) => <TechBadge key={i} name={t} color={project.color} />)}
        {project.tech.length > 5 && (
          <span className="tech-badge" style={{ color: 'var(--color-text-dim)' }}>+{project.tech.length - 5}</span>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 'auto' }}>
        <button onClick={() => onDetails(project)} className="btn-primary" style={{ fontSize: 11, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 5 }}>
          <BarChart2 size={12} /> DETAILS
        </button>
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 11, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 5 }}>
          <GitBranch size={12} /> GITHUB
        </a>
      </div>
    </div>
  </GlassCard>
);

const Projects = () => {
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="section">
      <SectionHeading
        label="04. PROJECTS"
        title="ls ./projects"
        subtitle="// AI systems, full-stack apps, and everything in between."
      />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`filter-btn ${filter === f ? 'active' : ''}`}>
            [ {f} ]
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {filtered.map((p, i) => (
          <Tilt3D key={p.id} className="tilt-card" style={{ borderRadius: 8, height: '100%' }}>
            <ProjectCard project={p} onDetails={setSelected} />
          </Tilt3D>
        ))}
        {/* Coming Soon Card */}
        <Tilt3D className="tilt-card" style={{ borderRadius: 8, height: '100%' }}>
          <div style={{
            height: '100%',
            border: '1px dashed var(--color-border-bright)',
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 40,
            background: 'rgba(0, 255, 136, 0.02)',
            color: 'var(--color-text-dim)',
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            textAlign: 'center',
            gap: 16
          }}>
            <div className="cursor-blink" style={{ width: 10, height: 20, background: 'var(--color-primary)' }} />
            <span style={{ color: 'var(--color-text-muted)' }}>Loading future_projects...</span>
            <span style={{ fontSize: 11, opacity: 0.6 }}>More updates coming soon.</span>
          </div>
        </Tilt3D>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 5000,
          background: 'rgba(0,0,0,0.88)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'fadeIn 0.2s ease',
          padding: 20,
        }} onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
          <div className="glass-bright" style={{
            maxWidth: 780, width: '100%',
            maxHeight: '90vh', overflowY: 'auto',
            borderRadius: 12,
            border: `1px solid ${selected.color}55`,
            boxShadow: `0 0 40px ${selected.color}22`,
          }}>
            {/* Modal header */}
            <div style={{
              padding: '16px 20px',
              background: 'rgba(0,0,0,0.4)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="terminal-dot dot-red" onClick={() => setSelected(null)} style={{ cursor: 'pointer' }} />
                <div className="terminal-dot dot-yellow" />
                <div className="terminal-dot dot-green" />
                <span className="terminal-title">{selected.filename} — architecture</span>
              </div>
              <button onClick={() => setSelected(null)} style={{
                background: 'transparent', border: 'none',
                color: 'var(--color-text-muted)', cursor: 'pointer', fontSize: 20,
                display: 'flex', alignItems: 'center',
              }}><X size={18} /></button>
            </div>

            <div style={{ padding: 24 }}>
              <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 22, fontWeight: 800, color: selected.color, marginBottom: 8 }}>
                {selected.title}
              </h2>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: 20 }}>
                {selected.description}
              </p>

              {/* Highlights */}
              <div style={{ marginBottom: 20 }}>
                <div className="section-label" style={{ marginBottom: 10 }}>HIGHLIGHTS</div>
                {selected.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    <span style={{ color: selected.color }}>→</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div style={{ marginBottom: 20 }}>
                <div className="section-label" style={{ marginBottom: 10 }}>TECH STACK</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selected.tech.map((t, i) => <TechBadge key={i} name={t} color={selected.color} />)}
                </div>
              </div>

              {/* Architecture */}
              <div style={{ marginBottom: 20 }}>
                <div className="section-label" style={{ marginBottom: 10 }}>ARCHITECTURE DIAGRAM</div>
                <ArchitectureView project={selected} />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <a href={selected.github} target="_blank" rel="noreferrer" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><GitBranch size={14} /> GitHub</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;