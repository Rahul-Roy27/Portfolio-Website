import { useEffect } from 'react';
import React, { createContext, useContext, useState } from 'react';

const AudioCtx = createContext();

export const useAudio = () => {
  const context = useContext(AudioCtx);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};

// Web Audio API synth for keyboard click SFX
function createClickSound(audioContext) {
  return () => {
    try {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.05);
      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.08);
    } catch (e) { /* silence */ }
  };
}

function createChimeSound(audioContext) {
  return () => {
    try {
      const freqs = [523, 659, 784];
      freqs.forEach((freq, i) => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, audioContext.currentTime + i * 0.1);
        gain.gain.linearRampToValueAtTime(0.06, audioContext.currentTime + i * 0.1 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + i * 0.1 + 0.3);
        osc.start(audioContext.currentTime + i * 0.1);
        osc.stop(audioContext.currentTime + i * 0.1 + 0.3);
      });
    } catch (e) { /* silence */ }
  };
}

export const AudioProvider = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [audioCtxRef] = useState(() => {
    try { return new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  });

  const playClick = () => {
    if (isMuted || !audioCtxRef) return;
    if (audioCtxRef.state === 'suspended') audioCtxRef.resume();
    createClickSound(audioCtxRef)();
  };

  const playChime = () => {
    if (isMuted || !audioCtxRef) return;
    if (audioCtxRef.state === 'suspended') audioCtxRef.resume();
    createChimeSound(audioCtxRef)();
  };

  const toggleMute = () => setIsMuted(m => !m);

  return (
    <AudioCtx.Provider value={{ isMuted, toggleMute, playClick, playChime }}>
      {children}
    </AudioCtx.Provider>
  );
};