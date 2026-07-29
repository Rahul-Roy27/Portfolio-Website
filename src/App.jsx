import React, { useState, useEffect } from 'react';
import Navbar from './components/navigation/Navbar';
import { useTheme } from './context/ThemeContext';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import ParticleCanvas from './components/background/ParticleCanvas';
import ScanlineOverlay from './components/background/ScanlineOverlay';
import FloatingOrbs from './components/background/FloatingOrbs';
import CliModal from './components/cli/CliModal';
import { useScrollReveal, useScrollProgress } from './hooks/useScrollAnimations';
import FloatingChatbot from './components/ai/FloatingChatbot';
import BootSequence from './components/common/BootSequence';

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  // Ensure page starts at top on refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useScrollReveal();
  useScrollProgress();
  return (
    <>
      {!bootComplete && <BootSequence onComplete={() => setBootComplete(true)} />}

      {/* Glowing scroll progress bar */}
      <div className="scroll-progress-bar" />
      {/* Moving scan line */}
      <div className="moving-scan" />
      {/* Mega ambient orbs */}
      <div style={{ position:'fixed', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:1 }}>
        <div className="mega-orb mega-orb-1" />
        <div className="mega-orb mega-orb-2" />
        <div className="mega-orb mega-orb-3" />
      </div>
      {/* Fixed background layers */}
      <ParticleCanvas />
      <FloatingOrbs />
      <ScanlineOverlay />

      {/* Main layout */}
      <div style={{ position: 'relative', zIndex: 5, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main style={{ flex: 1, padding: '0 24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <Hero />
          <div data-reveal="fade"><About /></div>
          <div data-reveal="left" data-delay="100"><Skills /></div>
          <div data-reveal data-delay="100"><Projects /></div>
          <div data-reveal="right" data-delay="100"><Education /></div>
          <div data-reveal="scale" data-delay="100"><Contact /></div>
        </main>

        <Footer />
      </div>

      {/* CLI Terminal Overlay */}
      <CliModal />

      {/* AI Portfolio Chatbot */}
      <FloatingChatbot />
    </>
  );
}

export default App;