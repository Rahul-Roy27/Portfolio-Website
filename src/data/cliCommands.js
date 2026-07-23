import { portfolioData } from './portfolioData';
import { projectsData } from './projectsData';
import { skillsData } from './skillsData';

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export const cliCommands = {
  help: {
    description: 'List all available commands',
    execute: () => ({
      type: 'help',
      content: `
┌─────────────────────────────────────────────────────────┐
│                   AVAILABLE COMMANDS                    │
├──────────────────┬──────────────────────────────────────┤
│  help            │  Show this help menu                 │
│  whoami          │  Display profile summary             │
│  cat resume      │  Print formatted resume              │
│  ls projects     │  List all projects                   │
│  skills          │  Show skills matrix                  │
│  contact         │  Get contact information             │
│  theme <name>    │  Switch theme (cyber/matrix/synth/dark)│
│  sudo hire       │  🚀 Trigger hire sequence            │
│  clear           │  Clear terminal output               │
│  exit            │  Close this terminal                 │
└──────────────────┴──────────────────────────────────────┘
      `.trim(),
    }),
  },

  whoami: {
    description: 'Display profile summary',
    execute: () => ({
      type: 'profile',
      content: `
╔═══════════════════════════════════════════════════════╗
║  USER: ${portfolioData.name.padEnd(46)}║
║  ROLE: ${portfolioData.title.padEnd(46)}║
║  LOC : ${portfolioData.location.padEnd(46)}║
║  UNI : ${portfolioData.university.padEnd(46)}║
║  STATUS: ✅ ${portfolioData.status.padEnd(43)}║
╠═══════════════════════════════════════════════════════╣
║  CURRENT FOCUS:                                       ║
${portfolioData.currentFocus.map(f => `║    → ${f.padEnd(50)}║`).join('\n')}
╠═══════════════════════════════════════════════════════╣
║  LINKS:                                               ║
║    github   → github.com/Rahul-Roy27                  ║
║    linkedin → linkedin.com/in/rahulroy27               ║
║    email    → rahulroy27606@gmail.com                  ║
╚═══════════════════════════════════════════════════════╝
      `.trim(),
    }),
  },

  'cat resume': {
    description: 'Print formatted resume',
    execute: () => ({
      type: 'resume',
      content: portfolioData.resumeText.trim(),
    }),
  },

  'ls projects': {
    description: 'List all projects',
    execute: () => ({
      type: 'projects',
      content: projectsData.map((p, i) =>
        `[${String(i + 1).padStart(2, '0')}] ${p.filename.padEnd(28)} → ${p.tagline}`
      ).join('\n'),
      projects: projectsData,
    }),
  },

  skills: {
    description: 'Show skills list',
    execute: () => ({
      type: 'skills',
      content: skillsData.map(cat =>
        `\n▶ ${cat.category}\n` +
        cat.skills.map(s => `  ▸ ${s.name}`).join('\n')
      ).join('\n'),
    }),
  },

  contact: {
    description: 'Get contact information',
    execute: () => ({
      type: 'contact',
      content: `
┌─────────────────────────────────────────┐
│           CONTACT RAHUL ROY             │
├─────────────────────────────────────────┤
│  📧 Email   : rahulroy27606@gmail.com   │
│  💼 LinkedIn: linkedin.com/in/rahulroy27│
│  🐙 GitHub  : github.com/Rahul-Roy27   │
│  📍 Location: Panipat, Haryana, India  │
└─────────────────────────────────────────┘
[TIP] Scroll to #contact section to send a message!
      `.trim(),
    }),
  },

  'sudo hire': {
    description: 'Trigger hire sequence 🚀',
    execute: (_, { confetti } = {}) => {
      setTimeout(() => {
        scrollTo('contact');
        if (typeof confetti === 'function') {
          confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
        }
      }, 500);
      return {
        type: 'hire',
        content: `
⚡ SUDO HIRE PROTOCOL INITIATED ⚡

[████████████████████] 100% — Processing request...

✅ Authorization granted.
✅ Candidate profile: EXCEPTIONAL
✅ Tech stack match: 98.7%
✅ Culture fit: STRONG
✅ Redirect → contact section...

🎉 Excellent choice! Rahul is ready to build amazing things!
        `.trim(),
      };
    },
  },

  clear: {
    description: 'Clear terminal output',
    execute: () => ({ type: 'clear' }),
  },

  exit: {
    description: 'Close this terminal',
    execute: () => ({ type: 'exit' }),
  },
};

export const parseCommand = (input) => {
  const trimmed = input.trim().toLowerCase();

  // Check for exact matches first
  if (cliCommands[trimmed]) {
    return cliCommands[trimmed].execute;
  }

  // Check for theme command
  if (trimmed.startsWith('theme ')) {
    const themeName = trimmed.replace('theme ', '').trim();
    const themeMap = {
      cyber: 'cyberpunk', cyberpunk: 'cyberpunk',
      matrix: 'matrix',
      synth: 'synthwave', synthwave: 'synthwave',
      dark: 'obsidian', obsidian: 'obsidian',
    };
    const theme = themeMap[themeName];
    if (theme) {
      return () => ({ type: 'theme', theme, content: `✅ Theme switched to: ${theme}` });
    }
    return () => ({
      type: 'error',
      content: `❌ Unknown theme: "${themeName}". Try: cyber, matrix, synth, dark`,
    });
  }

  // Not found
  return () => ({
    type: 'error',
    content: `❌ Command not found: "${input}"\n   Type "help" to see available commands.`,
  });
};
