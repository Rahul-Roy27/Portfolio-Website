import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTerminal } from '../../context/TerminalContext';
import { useTheme } from '../../context/ThemeContext';
import { useAudio } from '../../context/AudioContext';
import { parseCommand } from '../../data/cliCommands';

const PROMPT = (
  <span>
    <span style={{ color: 'var(--color-primary)' }}>rahul</span>
    <span style={{ color: 'var(--color-text-muted)' }}>@</span>
    <span style={{ color: 'var(--color-accent)' }}>portfolio</span>
    <span style={{ color: 'var(--color-text-muted)' }}>:~$</span>
  </span>
);

const OutputLine = ({ entry }) => {
  if (entry.type === 'input') {
    return (
      <div style={{ marginBottom: 4 }}>
        {PROMPT}&nbsp;
        <span style={{ color: 'var(--color-text)' }}>{entry.content}</span>
      </div>
    );
  }
  if (entry.type === 'system') {
    return <div style={{ color: 'var(--color-text-dim)', fontSize: 11, marginBottom: 4 }}>{entry.content}</div>;
  }
  if (entry.type === 'error') {
    return <div style={{ color: '#ff5555', marginBottom: 4, whiteSpace: 'pre-wrap' }}>{entry.content}</div>;
  }
  if (entry.type === 'hire') {
    return <div style={{ color: 'var(--color-primary)', fontWeight: 700, marginBottom: 4, whiteSpace: 'pre-wrap' }}>{entry.content}</div>;
  }
  return (
    <div style={{
      color: entry.type === 'profile' || entry.type === 'resume' ? 'var(--color-primary)' : 'var(--color-text-muted)',
      marginBottom: 4,
      whiteSpace: 'pre-wrap',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
    }}>
      {entry.content}
    </div>
  );
};

const CliModal = () => {
  const { isOpen, closeTerminal, history, addToHistory, clearHistory, commandHistory, addCommand } = useTerminal();
  const { toggleTheme } = useTheme();
  const { playClick } = useAudio();
  const [input, setInput] = useState('');
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const execute = useCallback((cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    addToHistory({ type: 'input', content: trimmed });
    addCommand(trimmed);
    playClick();

    if (trimmed === 'clear') {
      clearHistory();
      setInput('');
      return;
    }
    if (trimmed === 'exit') {
      closeTerminal();
      setInput('');
      return;
    }

    const fn = parseCommand(trimmed);
    const result = fn();

    if (result.type === 'theme' && result.theme) {
      toggleTheme(result.theme);
    }

    addToHistory(result);
    setInput('');
    setHistIdx(-1);
  }, [addToHistory, addCommand, clearHistory, closeTerminal, toggleTheme, playClick]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, commandHistory.length - 1);
      setHistIdx(newIdx);
      setInput(commandHistory[newIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? '' : commandHistory[newIdx] || '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const cmds = ['help', 'whoami', 'cat resume', 'ls projects', 'skills', 'contact', 'sudo hire', 'clear', 'exit', 'theme cyber', 'theme matrix', 'theme synth', 'theme dark'];
      const match = cmds.find(c => c.startsWith(input) && c !== input);
      if (match) setInput(match);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cli-overlay" onClick={(e) => { if (e.target === e.currentTarget) closeTerminal(); }}>
      <div className="cli-window glass">
        {/* Header */}
        <div className="terminal-chrome">
          <div className="terminal-dot dot-red" onClick={closeTerminal} style={{ cursor: 'pointer' }} />
          <div className="terminal-dot dot-yellow" />
          <div className="terminal-dot dot-green" />
          <span className="terminal-title" style={{ flex: 1 }}>
            rahul@portfolio:~$ — Interactive CLI Terminal
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-dim)' }}>
            [ESC to close]
          </span>
        </div>

        {/* Output */}
        <div className="cli-body" ref={bodyRef}>
          {/* Banner */}
          <div style={{ color: 'var(--color-primary)', fontWeight: 700, marginBottom: 8, lineHeight: 1.4, fontSize: 11, whiteSpace: 'pre' }}>{`
  ██████╗  █████╗ ██╗  ██╗██╗   ██╗██╗
  ██╔══██╗██╔══██╗██║  ██║██║   ██║██║
  ██████╔╝███████║███████║██║   ██║██║
  ██╔══██╗██╔══██║██╔══██║██║   ██║██║
  ██║  ██║██║  ██║██║  ██║╚██████╔╝███████╗
`.trim()}</div>
          <div style={{ color: 'var(--color-text-dim)', fontSize: 11, marginBottom: 14 }}>
            Portfolio Terminal v1.0.0 — Type <span style={{ color: 'var(--color-primary)' }}>help</span> to get started. Tab-completion &amp; history supported.
          </div>

          {history.map((entry, i) => (
            <OutputLine key={i} entry={entry} />
          ))}

          {/* Blinking cursor line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            {PROMPT}&nbsp;
            <span className="animate-blink" style={{
              display: 'inline-block', width: 8, height: 14,
              background: 'var(--color-primary)', verticalAlign: 'middle',
            }} />
          </div>
        </div>

        {/* Input */}
        <div className="cli-input-line">
          {PROMPT}&nbsp;
          <input
            ref={inputRef}
            className="cli-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command..."
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
};

export default CliModal;