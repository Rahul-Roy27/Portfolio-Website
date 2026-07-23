import React, { useState } from 'react';
import { GitBranch, Link, Mail, Send } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';
import { portfolioData } from '../../data/portfolioData';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1800);
  };

  const SOCIALS = [
    { icon: <GitBranch size={18} />, label: 'GitHub',   url: portfolioData.socials.github,   color: '#ffffff' },
    { icon: <Link     size={18} />, label: 'LinkedIn', url: portfolioData.socials.linkedin,  color: '#0088ff' },
    { icon: <Mail     size={18} />, label: 'Email',    url: portfolioData.socials.email,     color: '#00ff88' },
  ];

  return (
    <section id="contact" className="section">
      <SectionHeading
        label="06. CONTACT"
        title="send-message --interactive"
        subtitle="// Open for internships, full-time roles, and exciting projects."
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {/* Terminal form */}
        <GlassCard style={{ overflow: 'hidden' }}>
          <div className="terminal-chrome">
            <div className="terminal-dot dot-red" />
            <div className="terminal-dot dot-yellow" />
            <div className="terminal-dot dot-green" />
            <span className="terminal-title">rahul@portfolio:~$ send-message --interactive</span>
          </div>

          <div style={{ padding: '20px 24px' }}>
            {status === 'sent' ? (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 2, animation: 'fadeIn 0.5s ease' }}>
                <div style={{ color: 'var(--color-primary)' }}>✅ Message transmitted successfully!</div>
                <div style={{ color: 'var(--color-text-muted)' }}>→ Recipient: rahulroy27606@gmail.com</div>
                <div style={{ color: 'var(--color-text-muted)' }}>→ Status: DELIVERED</div>
                <div style={{ color: 'var(--color-text-muted)', marginTop: 12 }}>
                  I'll get back to you within 24 hours. 🚀
                </div>
                <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="btn-outline" style={{ marginTop: 20, fontSize: 11 }}>
                  ↩ Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { name: 'name',    placeholder: 'Your Name',    label: 'SENDER_NAME', type: 'text' },
                  { name: 'email',   placeholder: 'your@email.com', label: 'SENDER_EMAIL', type: 'email' },
                  { name: 'subject', placeholder: 'Subject / Role / Project', label: 'SUBJECT', type: 'text' },
                ].map(field => (
                  <div key={field.name}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)', marginBottom: 5, letterSpacing: '0.1em' }}>
                      <span style={{ color: 'var(--color-primary)' }}>$</span> {field.label}:
                    </div>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      style={{
                        width: '100%',
                        background: 'rgba(0,0,0,0.4)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 3,
                        color: 'var(--color-text)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        padding: '8px 12px',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                      onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
                    />
                  </div>
                ))}

                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)', marginBottom: 5, letterSpacing: '0.1em' }}>
                    <span style={{ color: 'var(--color-primary)' }}>$</span> MESSAGE_PAYLOAD:
                  </div>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={5}
                    style={{
                      width: '100%',
                      background: 'rgba(0,0,0,0.4)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 3,
                      color: 'var(--color-text)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      padding: '8px 12px',
                      outline: 'none',
                      resize: 'vertical',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Send size={13} /> {status === 'sending' ? 'TRANSMITTING...' : 'TRANSMIT_MESSAGE'}
                </button>
              </form>
            )}
          </div>
        </GlassCard>

        {/* Info sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Social Links */}
          <GlassCard style={{ padding: 20 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>DIRECT CHANNELS</div>
            {SOCIALS.map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', marginBottom: 8,
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--color-border)',
                borderRadius: 4,
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = s.color; e.currentTarget.style.background = `${s.color}10`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.background = 'rgba(0,0,0,0.3)'; }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: s.color, fontWeight: 600 }}>
                  {s.label}
                </span>
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)' }}>→</span>
              </a>
            ))}
          </GlassCard>

          {/* Status card */}
          <GlassCard style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="status-dot" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-primary)', fontWeight: 700 }}>
                ACTIVELY SEEKING
              </span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
              {['Software Dev Internships', 'Front-End Developer Roles', 'AI/ML Learning Projects', 'Freelance Web Projects'].map((r, i) => (
                <div key={i}>
                  <span style={{ color: 'var(--color-primary)' }}>→</span> {r}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;