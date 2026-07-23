import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const TerminalContext = createContext();

export const useTerminal = () => {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error('useTerminal must be used within TerminalProvider');
  return ctx;
};

export const TerminalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState([
    { type: 'system', content: 'Terminal v1.0.0 — Type "help" for available commands.' }
  ]);
  const [commandHistory, setCommandHistory] = useState([]);

  const openTerminal = () => setIsOpen(true);
  const closeTerminal = () => setIsOpen(false);
  const toggleTerminal = () => setIsOpen(o => !o);

  const addToHistory = (entry) => setHistory(h => [...h, entry]);
  const clearHistory = () => setHistory([{ type: 'system', content: 'Terminal cleared.' }]);
  const addCommand = (cmd) => setCommandHistory(h => [cmd, ...h].slice(0, 50));

  // Keyboard shortcut: Ctrl + ` or Ctrl + K
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && (e.key === '`' || e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        toggleTerminal();
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen]);

  return (
    <TerminalContext.Provider value={{
      isOpen, openTerminal, closeTerminal, toggleTerminal,
      history, addToHistory, clearHistory,
      commandHistory, addCommand
    }}>
      {children}
    </TerminalContext.Provider>
  );
};
