import React, { useState, useRef } from 'react';
import GlassCard from '../common/GlassCard';
import SectionHeading from '../common/SectionHeading';

const DOCUMENTS = [
  { id: 'resume',      label: '📄 resume.md',           color: '#00ff88' },
  { id: 'multi-agent', label: '🤖 multi_agent_spec.txt', color: '#0088ff' },
  { id: 'cs-curriculum', label: '📚 cs_curriculum.pdf', color: '#ff007f' },
];

const SAMPLE_QUERIES = {
  resume:         ['What is Rahul\'s tech stack?', 'What projects has Rahul built?', 'What is Rahul\'s education?'],
  'multi-agent':  ['How does agent routing work?', 'What is the memory architecture?', 'Explain the tool-calling layer'],
  'cs-curriculum': ['What ML courses are covered?', 'What programming languages?', 'List core CS modules'],
};

const SAMPLE_RESPONSES = {
  'What is Rahul\'s tech stack?': `Rahul's primary stack includes:
• **Python + FastAPI** — Backend API development
• **LangChain / LangGraph** — LLM orchestration  
• **ChromaDB / Qdrant** — Vector storage and retrieval
• **React + TypeScript** — Frontend interfaces
• **Docker + AWS** — Deployment and infrastructure`,
  'What projects has Rahul built?': `Rahul has built 12+ projects including:
• **NeuroRAG** — Multi-agent RAG with LangGraph
• **Code Assistant** — GPT-4 powered code copilot
• **Cyber Dashboard** — Real-time analytics platform
• **Doc Intelligence** — Enterprise document pipeline`,
  default: `Based on the retrieved context, I can answer that this document contains relevant information about Rahul Roy's capabilities as an AI Engineer and Full-Stack Developer, with expertise in RAG systems, multi-agent architectures, and modern web technologies.`,
};

const STEPS = [
  { id: 'chunk',    label: '1. Chunking',        icon: '✂️',  color: '#00ff88' },
  { id: 'embed',    label: '2. Embedding',       icon: '🧮',  color: '#0088ff' },
  { id: 'retrieve', label: '3. Retrieval',       icon: '🔍',  color: '#ff007f' },
  { id: 'generate', label: '4. LLM Generation', icon: '🤖',  color: '#00f0ff' },
];

const CHUNK_DATA = [
  { text: 'Rahul Roy is an AI Engineer specializing...', tokens: 42, score: 0.94 },
  { text: 'Key skills: LangChain, ChromaDB, FastAPI...', tokens: 38, score: 0.87 },
  { text: 'Projects: NeuroRAG, Code Assistant...', tokens: 35, score: 0.82 },
];

const RagPlayground = () => {
  const [doc, setDoc]             = useState('resume');
  const [query, setQuery]         = useState('');
  const [running, setRunning]     = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [result, setResult]       = useState(null);
  const inputRef = useRef(null);

  const simulate = async (q) => {
    const question = q || query;
    if (!question.trim()) return;
    setQuery(question);
    setRunning(true);
    setResult(null);
    setActiveStep(0);

    for (let i = 0; i < STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 900));
      setActiveStep(i);
    }
    await new Promise(r => setTimeout(r, 800));
    setActiveStep(4);
    setResult(SAMPLE_RESPONSES[question] || SAMPLE_RESPONSES.default);
    setRunning(false);
  };

  const reset = () => { setActiveStep(-1); setResult(null); setQuery(''); };

  return (
    <section id="rag" className="section">
      <SectionHeading
        label="03. AI-LAB"
        title="RAG Playground"
        subtitle="// Interactive demo: watch a real RAG pipeline execute step-by-step."
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
        {/* Input Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Document Selector */}
          <GlassCard style={{ padding: 20 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 12, letterSpacing: '0.1em' }}>
              ▸ SELECT DOCUMENT
            </div>
            {DOCUMENTS.map(d => (
              <button key={d.id} onClick={() => { setDoc(d.id); reset(); }} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '10px 14px', marginBottom: 6,
                background: doc === d.id ? `${d.color}18` : 'transparent',
                border: `1px solid ${doc === d.id ? d.color : 'var(--color-border)'}`,
                borderRadius: 4,
                color: doc === d.id ? d.color : 'var(--color-text-muted)',
                fontFamily: 'var(--font-mono)', fontSize: 12,
                cursor: 'pointer', transition: 'all 0.2s',
              }}>{d.label}</button>
            ))}
          </GlassCard>

          {/* Query Input */}
          <GlassCard style={{ padding: 20 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 12, letterSpacing: '0.1em' }}>
              ▸ ENTER QUERY
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && simulate()}
                placeholder="Ask anything about the document..."
                style={{
                  flex: 1,
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 4,
                  color: 'var(--color-text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  padding: '8px 12px',
                  outline: 'none',
                }}
              />
              <button onClick={() => simulate()} disabled={running} className="btn-primary" style={{ padding: '8px 14px', fontSize: 12 }}>
                {running ? '...' : '▶'}
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(SAMPLE_QUERIES[doc] || []).map((q, i) => (
                <button key={i} onClick={() => simulate(q)} style={{
                  textAlign: 'left', background: 'transparent',
                  border: '1px solid var(--color-border)',
                  borderRadius: 3, padding: '6px 10px',
                  color: 'var(--color-text-muted)',
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.color = 'var(--color-primary)'; e.target.style.borderColor = 'var(--color-primary)'; }}
                onMouseLeave={e => { e.target.style.color = 'var(--color-text-muted)'; e.target.style.borderColor = 'var(--color-border)'; }}>
                  💬 {q}
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Pipeline Visualizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Step indicators */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{
                flex: 1, padding: '8px 6px', borderRadius: 4, textAlign: 'center',
                background: activeStep >= i ? `${s.color}18` : 'var(--color-primary-faint)',
                border: `1px solid ${activeStep >= i ? s.color : 'var(--color-border)'}`,
                fontFamily: 'var(--font-mono)', fontSize: 10,
                color: activeStep >= i ? s.color : 'var(--color-text-dim)',
                transition: 'all 0.4s ease',
                boxShadow: activeStep === i ? `0 0 12px ${s.color}44` : 'none',
              }}>
                <div style={{ fontSize: 16, marginBottom: 2 }}>{s.icon}</div>
                <div style={{ lineHeight: 1.3 }}>{s.label.split('.')[1]?.trim()}</div>
              </div>
            ))}
          </div>

          {/* Chunk Display */}
          <GlassCard style={{ padding: 16, minHeight: 120 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)', marginBottom: 10 }}>
              {activeStep >= 0 ? '// Retrieved chunks with similarity scores:' : '// Awaiting query...'}
            </div>
            {activeStep >= 0 && CHUNK_DATA.map((c, i) => (
              <div key={i} style={{
                display: 'flex', gap: 10, alignItems: 'flex-start',
                marginBottom: 8, padding: '6px 10px',
                background: 'rgba(0,0,0,0.3)', borderRadius: 3,
                border: '1px solid var(--color-border)',
                animation: 'fadeIn 0.3s ease',
                animationDelay: `${i * 0.15}s`,
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-primary)', minWidth: 36 }}>
                  [{(c.score * 100).toFixed(0)}%]
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-muted)', flex: 1 }}>
                  {c.text}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)' }}>
                  {c.tokens}tok
                </span>
              </div>
            ))}
          </GlassCard>

          {/* Response */}
          <GlassCard style={{ overflow: 'hidden', flex: 1 }}>
            <div className="terminal-chrome">
              <div className="terminal-dot dot-red" />
              <div className="terminal-dot dot-yellow" />
              <div className="terminal-dot dot-green" />
              <span className="terminal-title">🤖 LLM Response</span>
            </div>
            <div style={{ padding: '16px 20px', minHeight: 140, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.8 }}>
              {result ? (
                <div style={{ color: 'var(--color-text)', animation: 'fadeIn 0.5s ease', whiteSpace: 'pre-line' }}>
                  {result}
                </div>
              ) : running ? (
                <div style={{ color: 'var(--color-text-muted)' }}>
                  {STEPS[activeStep]?.label || '...'}&nbsp;
                  <span className="animate-blink">█</span>
                </div>
              ) : (
                <div style={{ color: 'var(--color-text-dim)' }}>
                  // Select a document and run a query to see the pipeline execute
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default RagPlayground;