import React, { useState, useEffect } from 'react';

const DECRYPT_TEXT = "AI_ENGINEER // FULL_STACK // SYSTEM_ONLINE";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>";

const BootSequence = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [decryptedText, setDecryptedText] = useState("");
  const [hexStream, setHexStream] = useState([]);

  // Generate random hex streams
  useEffect(() => {
    const interval = setInterval(() => {
      const stream = Array.from({ length: 40 }, () => 
        "0x" + Math.floor(Math.random() * 16777215).toString(16).toUpperCase().padStart(6, '0')
      );
      setHexStream(stream);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Progress Bar
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 12;
      if (p > 100) p = 100;
      setProgress(p);
      if (p === 100) {
        clearInterval(interval);
        setTimeout(() => setIsFading(true), 600);
        setTimeout(onComplete, 1400); // Wait for fade out
      }
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  // Decrypt Text Effect
  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecryptedText(
        DECRYPT_TEXT.split("")
          .map((char, index) => {
            if (index < iteration) return char;
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (iteration >= DECRYPT_TEXT.length) clearInterval(interval);
      iteration += 1/3; 
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Progress bar string
  const bars = Math.floor(progress / 5);
  const progressStr = `[${"█".repeat(bars)}${"░".repeat(20 - bars)}] ${Math.floor(progress)}%`;

  return (
    <div className={`boot-container ${isFading ? 'fade-out' : ''}`}>
      {/* CSS Styles */}
      <style>{`
        .boot-container {
          position: fixed;
          inset: 0;
          z-index: 999999;
          background-color: #030303;
          color: var(--color-primary);
          font-family: 'Courier New', Courier, monospace;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          will-change: transform, opacity, filter;
          transition: opacity 1.2s ease-in, 
                      transform 1.2s cubic-bezier(0.5, 0, 0.1, 1),
                      filter 1.2s ease-in;
        }
        .boot-container.fade-out {
          opacity: 0;
          transform: scale(12);
          filter: blur(10px);
        }
        
        /* CRT Overlay */
        .boot-container::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          background-size: 100% 2px, 3px 100%;
          pointer-events: none;
        }

        /* Glitch Logo */
        .glitch-logo {
          font-size: 5rem;
          font-weight: 900;
          letter-spacing: 12px;
          position: relative;
          color: #fff;
          text-shadow: 0 0 20px var(--color-primary-glow);
          margin-bottom: 1.5rem;
          animation: glitch-anim 2s infinite;
          z-index: 10;
        }
        @media (max-width: 768px) {
          .glitch-logo { font-size: 3rem; letter-spacing: 6px; }
        }
        .glitch-logo::before, .glitch-logo::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          background: #030303;
          overflow: hidden;
        }
        .glitch-logo::before {
          left: 4px;
          text-shadow: -2px 0 red;
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }
        .glitch-logo::after {
          left: -4px;
          text-shadow: -2px 0 blue;
          animation: glitch-anim 2.5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0% { clip: rect(29px, 9999px, 83px, 0); }
          20% { clip: rect(65px, 9999px, 16px, 0); }
          40% { clip: rect(110px, 9999px, 4px, 0); }
          60% { clip: rect(41px, 9999px, 92px, 0); }
          80% { clip: rect(78px, 9999px, 34px, 0); }
          100% { clip: rect(8px, 9999px, 57px, 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip: rect(65px, 9999px, 100px, 0); }
          20% { clip: rect(10px, 9999px, 50px, 0); }
          40% { clip: rect(110px, 9999px, 10px, 0); }
          60% { clip: rect(5px, 9999px, 80px, 0); }
          80% { clip: rect(40px, 9999px, 20px, 0); }
          100% { clip: rect(90px, 9999px, 60px, 0); }
        }

        .decrypt-text {
          font-size: 1.1rem;
          letter-spacing: 3px;
          margin-bottom: 2.5rem;
          color: var(--color-primary);
          text-shadow: 0 0 10px var(--color-primary-glow);
          z-index: 10;
          text-align: center;
        }

        .progress-container {
          font-size: 1.2rem;
          margin-bottom: 1rem;
          color: #fff;
          z-index: 10;
        }

        .hex-stream {
          position: absolute;
          font-size: 0.8rem;
          opacity: 0.2;
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 1;
        }
        .hex-left { left: 20px; top: 20px; }
        .hex-right { right: 20px; bottom: 20px; text-align: right; }
        @media (max-width: 768px) {
          .hex-stream { display: none; }
        }
        
        .loading-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 500px;
          height: 500px;
          border-radius: 50%;
          border: 1px solid transparent;
          border-top: 1px solid var(--color-primary);
          border-bottom: 1px solid var(--color-primary);
          animation: spin 3s linear infinite;
          pointer-events: none;
          z-index: 2;
          opacity: 0.3;
        }
        .loading-ring-2 {
          width: 480px;
          height: 480px;
          border: 1px dashed var(--color-primary);
          border-top: 1px dashed transparent;
          border-bottom: 1px dashed transparent;
          animation: spin-reverse 6s linear infinite;
          opacity: 0.15;
        }
        
        @keyframes spin { 100% { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes spin-reverse { 100% { transform: translate(-50%, -50%) rotate(-360deg); } }
      `}</style>

      {/* Hex Streams */}
      <div className="hex-stream hex-left">
        {hexStream.slice(0, 20).map((hex, i) => <div key={`l-${i}`}>{hex}</div>)}
      </div>
      <div className="hex-stream hex-right">
        {hexStream.slice(20, 40).map((hex, i) => <div key={`r-${i}`}>{hex}</div>)}
      </div>

      {/* Holographic Rings */}
      <div className="loading-ring" />
      <div className="loading-ring loading-ring-2" />

      {/* Main Content */}
      <div className="glitch-logo" data-text="RAHUL ROY">RAHUL ROY</div>
      
      <div className="decrypt-text">{decryptedText}</div>

      <div className="progress-container">
        {progressStr}
      </div>

      <div style={{ fontSize: '0.9rem', opacity: 0.6, zIndex: 10, letterSpacing: '1px' }}>
        {progress < 100 ? "ESTABLISHING NEURAL LINK..." : "SYSTEM ONLINE."}
      </div>
    </div>
  );
};

export default BootSequence;
