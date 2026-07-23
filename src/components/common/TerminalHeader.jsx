import React from 'react';

const TerminalHeader = ({ title = 'terminal', onClose, onMinimize }) => (
  <div className="terminal-chrome">
    <div className="terminal-dot dot-red"   onClick={onClose}    title="Close" />
    <div className="terminal-dot dot-yellow" onClick={onMinimize} title="Minimize" />
    <div className="terminal-dot dot-green" title="Maximize" />
    <span className="terminal-title">{title}</span>
  </div>
);

export default TerminalHeader;
