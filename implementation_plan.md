# Implementation Plan - Cyber-Terminal & WebGL Developer Portfolio

Build a world-class, interactive **Cyber-Terminal & WebGL Developer Portfolio** for Rahul Roy (AI Engineer & Full-Stack Developer), featuring a retro-futuristic cyberpunk design system, dual GUI/CLI modes, interactive WebGL particle background, live AI RAG playground simulator, architecture visualizer, and customizable theme engine.

## User Review Required

> [!IMPORTANT]
> The portfolio plan specifies building the project directly in `c:\Users\ASUSVivobook\OneDrive\Desktop\portfolio` using Vite + React. Existing project plan file `PORTFOLIO_PLAN_AND_STRUCTURE.md` will be preserved as the master reference document.

> [!TIP]
> We will generate Web Audio synthesized keyboard click sound effects and canvas animations so the app works seamlessly out-of-the-box without missing external asset dependencies.

## Proposed Changes

### 1. Foundation & Dependencies

#### [NEW] [package.json](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/package.json)
#### [NEW] [vite.config.js](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/vite.config.js)
#### [NEW] [index.html](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/index.html)
- Initialize React + Vite project structure
- Add Google Fonts (`JetBrains Mono`, `Outfit`, `Inter`)
- Install core dependencies: `lucide-react`, `framer-motion`, `canvas-confetti`, `three`, `@react-three/fiber`

---

### 2. Design System & Theme Engine

#### [NEW] [src/index.css](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/index.css)
- Comprehensive CSS custom tokens for 4 themes: `cyberpunk` (Cyber Green), `matrix` (Matrix Rain), `synthwave` (Cyan/Magenta), `obsidian` (Monochrome Dark).
- CRT scanline overlays, glassmorphism borders, neon box-shadow glows, grid patterns, custom scrollbars, and keyframe animations (`matrix-pulse`, `glitch`, `scanline`, `float`).

#### [NEW] [src/context/ThemeContext.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/context/ThemeContext.jsx)
- Theme switcher state management (`cyberpunk`, `matrix`, `synthwave`, `obsidian`), synced with `data-theme` attribute on root `<html>`.

#### [NEW] [src/context/TerminalContext.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/context/TerminalContext.jsx)
- Global CLI Modal open/close state, shortcut listener (`Ctrl + ~` / `Ctrl + K`), command history, and current working directory state.

#### [NEW] [src/context/AudioContext.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/context/AudioContext.jsx)
- Web Audio API synthesizer engine for subtle mechanical keypress SFX, theme switch chimes, and toggle sound effects with mute state persistence.

---

### 3. Data Structures & Content

#### [NEW] [src/data/portfolioData.js](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/data/portfolioData.js)
- Rahul Roy bio, profile metrics, education (Geeta University), status badges, social/contact links, and ASCII art banner.

#### [NEW] [src/data/projectsData.js](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/data/projectsData.js)
- Curated AI & Full-Stack project showcases (e.g. Multi-Agent RAG System, Autonomous Code Assistant, Cyber-Analytics Dashboard) with tech stacks, architecture node specs, live demo/repo links, and highlights.

#### [NEW] [src/data/skillsData.js](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/data/skillsData.js)
- Skill categories (AI & Machine Learning, Full-Stack Web Development, Databases & Vector Search, DevOps & Tools) with proficiency percentages and key tech icons.

#### [NEW] [src/data/cliCommands.js](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/data/cliCommands.js)
- Terminal command parser and output generators for `help`, `whoami`, `cat resume`, `ls projects`, `theme <name>`, `sudo hire`, `skills`, `clear`, `contact`.

---

### 4. Background Optics & Reusable Components

#### [NEW] [src/components/background/ParticleCanvas.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/background/ParticleCanvas.jsx)
- Dynamic 2D/3D WebGL particle constellation responding to mouse proximity, movement velocity, and click ripples with theme-aligned particle colors.

#### [NEW] [src/components/background/ScanlineOverlay.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/background/ScanlineOverlay.jsx)
- Subtle CRT scanlines, screen flicker effect, and corner vignette overlays.

#### [NEW] [src/components/common/GlassCard.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/common/GlassCard.jsx)
#### [NEW] [src/components/common/TerminalHeader.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/common/TerminalHeader.jsx)
#### [NEW] [src/components/common/SectionHeading.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/common/SectionHeading.jsx)
#### [NEW] [src/components/common/TechBadge.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/common/TechBadge.jsx)
- Modular Cyberpunk UI primitives with neon glass borders, title bars, and hover animations.

---

### 5. Application Sections & Interactive Modules

#### [NEW] [src/components/navigation/Navbar.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/navigation/Navbar.jsx)
- Sticky glassmorphic header with live telemetry indicator, brand prompt, anchor links, theme picker dropdown, sound toggle, and CLI trigger button.

#### [NEW] [src/components/sections/Hero.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Hero.jsx)
- High-impact terminal hero header, typewriter `whoami` animation, status pulse badge (`AVAILABLE FOR INTERNSHIPS`), and interactive call-to-action buttons.

#### [NEW] [src/components/sections/About.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/About.jsx)
- Profile telemetry with crosshair reticle target frame, bio summary, core statistics, and `cat about.md` terminal preview.

#### [NEW] [src/components/sections/Skills.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Skills.jsx)
- Tabbed skill matrix with proficiency bars, experience tags, and interactive skill filter buttons.

#### [NEW] [src/components/sections/RagPlayground.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/RagPlayground.jsx)
- **Embedded AI RAG Playground**: Interactive simulator widget letting visitors select document samples, execute queries, and watch live 4-step pipeline animations:
  1. Document Chunking & Tokenization
  2. Dense Vector Retrieval (Cosine Similarity scores)
  3. Reranking & Context Selection
  4. Synthesized LLM Response Generation

#### [NEW] [src/components/sections/Projects.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Projects.jsx)
#### [NEW] [src/components/sections/ArchitectureView.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/ArchitectureView.jsx)
- Category filterable projects (`All`, `AI/ML`, `Full-Stack`), terminal chrome window containers, architecture deep-dive modal, and interactive SVG pipeline diagram node visualizer.

#### [NEW] [src/components/sections/Education.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Education.jsx)
- Glowing vertical timeline for Geeta University CS degree, academic accomplishments, key modules, and certifications.

#### [NEW] [src/components/sections/Contact.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Contact.jsx)
- Terminal command prompt style form (`send-message --interactive`) with instant telemetry submission response and direct email/social links.

#### [NEW] [src/components/sections/Footer.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/sections/Footer.jsx)
- System telemetry footer with real-time UTC timestamp clock, status ping, and top scroll button.

---

### 6. Interactive CLI Terminal Console

#### [NEW] [src/components/cli/CliModal.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/cli/CliModal.jsx)
#### [NEW] [src/components/cli/CommandPrompt.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/cli/CommandPrompt.jsx)
#### [NEW] [src/components/cli/CommandOutputs.jsx](file:///c:/Users/ASUSVivobook/OneDrive/Desktop/portfolio/src/components/cli/CommandOutputs.jsx)
- Fullscreen Linux-style overlay terminal supporting commands (`help`, `whoami`, `cat resume`, `ls projects`, `theme <name>`, `sudo hire` triggering neon confetti, `clear`, `contact`), auto-scrolling, history navigation (Up/Down arrows), and Tab auto-completion.

---

## Verification Plan

### Automated Build Verification
- Run `npm run build` to verify clean Vite bundle compilation without syntax or import errors.

### Manual & UI Verification
- Verify theme switching across all 4 themes (`cyberpunk`, `matrix`, `synthwave`, `obsidian`).
- Test CLI Terminal (`Ctrl + ~` / launch button) and verify commands execute properly.
- Test AI RAG Playground query simulation step-by-step.
- Verify sound SFX toggle functionality.
- Verify responsive layout across Desktop and Mobile screen sizes.
