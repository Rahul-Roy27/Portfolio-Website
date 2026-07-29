export const projectsData = [
  {
    id: 'portfolio-ai-chatbot',
    title: 'AI Portfolio Chatbot',
    filename: 'ai_chatbot.jsx',
    category: 'AI/ML',
    tagline: 'Interactive LLM assistant embedded in portfolio',
    description: `A personal AI assistant integrated directly into this portfolio website. 
Powered by the Google Gemini API, it uses a custom system prompt to act as my 
digital representative, answering visitor questions about my skills, projects, and background.`,
    tech: ['React', 'JavaScript', 'Google Gemini API', 'Tailwind CSS', 'Prompt Engineering'],
    highlights: [
      'Real-time conversational AI integration',
      'Custom prompt engineering for persona matching',
      'Modern glass-morphic floating chat UI',
      'Client-side API communication',
    ],
    github: 'https://github.com/Rahul-Roy27/Portfolio-Website',
    demo: null,
    color: '#10b981', // emerald-500
    architectureNodes: [
      { id: 'user', label: 'Visitor', x: 10, y: 50, type: 'input' },
      { id: 'ui', label: 'Chat UI', x: 35, y: 50, type: 'process' },
      { id: 'prompt', label: 'System Prompt', x: 60, y: 25, type: 'process' },
      { id: 'gemini', label: 'Gemini API', x: 60, y: 75, type: 'ai' },
      { id: 'response', label: 'AI Response', x: 85, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['user', 'ui'], ['ui', 'prompt'], ['ui', 'gemini'],
      ['prompt', 'gemini'], ['gemini', 'response']
    ],
  },
  {
    id: 'ai-research-assistant',
    title: 'AI Research Assistant',
    filename: 'ai_research_assistant.py',
    category: 'AI/ML',
    tagline: 'PDF-powered RAG assistant with Gemini & ChromaDB',
    description: `A PDF-based research assistant that extracts document content, creates
embeddings, and retrieves relevant information to answer user questions.
Built as an AI-powered RAG project using Google Gemini as the LLM backbone
and ChromaDB for vector storage.`,
    tech: ['Python', 'Streamlit', 'PyMuPDF', 'ChromaDB', 'SentenceTransformers', 'LangChain', 'Google Gemini'],
    highlights: [
      'Extracts and chunks PDF content using PyMuPDF',
      'Embeds document chunks with SentenceTransformers',
      'Stores & retrieves vectors via ChromaDB',
      'Generates answers with Google Gemini via LangChain',
    ],
    github: 'https://github.com/Rahul-Roy27/AI_Research_Assistant.git',
    demo: null,
    color: '#00ff88',
    architectureNodes: [
      { id: 'pdf', label: 'PDF Upload', x: 10, y: 50, type: 'input' },
      { id: 'pymupdf', label: 'PyMuPDF Parser', x: 28, y: 50, type: 'process' },
      { id: 'embed', label: 'SentenceTransformers', x: 48, y: 30, type: 'process' },
      { id: 'chroma', label: 'ChromaDB', x: 48, y: 70, type: 'db' },
      { id: 'gemini', label: 'Google Gemini', x: 70, y: 50, type: 'ai' },
      { id: 'ui', label: 'Streamlit UI', x: 88, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['pdf', 'pymupdf'], ['pymupdf', 'embed'], ['pymupdf', 'chroma'],
      ['embed', 'chroma'], ['chroma', 'gemini'], ['gemini', 'ui']
    ],
  },
  {
    id: 'aniverse',
    title: 'AniVerse',
    filename: 'aniverse_app.jsx',
    category: 'Full-Stack',
    tagline: 'React anime browser with Jikan API & infinite scroll',
    description: `A React-based anime browsing app powered by the Jikan API.
Supports anime search, genre-based routing, infinite scrolling, skeleton
loading states, and a fully responsive modern UI.`,
    tech: ['React', 'JavaScript', 'Jikan API', 'CSS', 'React Router'],
    highlights: [
      'Anime search with live query results',
      'Genre-based routing with React Router',
      'Infinite scrolling for large datasets',
      'Skeleton loading for smooth UX',
    ],
    github: 'https://github.com/Rahul-Roy27/AniVerse.git',
    demo: null,
    color: '#0088ff',
    architectureNodes: [
      { id: 'user', label: 'User', x: 10, y: 50, type: 'input' },
      { id: 'router', label: 'React Router', x: 28, y: 50, type: 'process' },
      { id: 'search', label: 'Search Component', x: 48, y: 30, type: 'process' },
      { id: 'jikan', label: 'Jikan API', x: 48, y: 70, type: 'db' },
      { id: 'scroll', label: 'Infinite Scroll', x: 70, y: 50, type: 'process' },
      { id: 'ui', label: 'Anime Cards UI', x: 88, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['user', 'router'], ['router', 'search'], ['search', 'jikan'],
      ['jikan', 'scroll'], ['scroll', 'ui']
    ],
  },
  {
    id: 'school-website',
    title: 'Ruzhukhrie GHSS Website',
    filename: 'ghss_website.jsx',
    category: 'Full-Stack',
    tagline: 'Modern responsive school website redesign',
    description: `A modern and fully responsive website built with React for Rüzhukhrie Government
Higher Secondary School. Features component-based architecture, institutional branding,
school information pages, and a clean mobile-friendly UI.`,
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Built with React component-based architecture',
      'Fully responsive mobile-friendly layout',
      'Clean institutional branding & design',
      'Structured school information pages',
    ],
    github: 'https://github.com/Rahul-Roy27/Ruzhukhrie-ghss-website.git',
    demo: null,
    color: '#ff007f',
    architectureNodes: [
      { id: 'react', label: 'React App', x: 10, y: 50, type: 'input' },
      { id: 'comp', label: 'Components', x: 30, y: 30, type: 'process' },
      { id: 'css', label: 'CSS Styling', x: 30, y: 70, type: 'process' },
      { id: 'state', label: 'State & Props', x: 55, y: 50, type: 'process' },
      { id: 'browser', label: 'Browser', x: 80, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['react', 'comp'], ['react', 'css'],
      ['comp', 'state'], ['css', 'state'], ['state', 'browser']
    ],
  },
  {
    id: 'event-management',
    title: 'Event Management Website',
    filename: 'event_management.html',
    category: 'Full-Stack',
    tagline: 'Front-end event platform with Bootstrap & clean UI',
    description: `A front-end event management platform designed to display and organize
event information with a clean, responsive layout and user-friendly navigation.
Built with Bootstrap for rapid responsive development.`,
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    highlights: [
      'Clean event listing & info display',
      'Bootstrap grid-based responsive design',
      'User-friendly navigation structure',
      'Organized event data presentation',
    ],
    github: 'https://github.com/Rahul-Roy27/Event-Management-Website.git',
    demo: null,
    color: '#00f0ff',
    architectureNodes: [
      { id: 'html', label: 'HTML Pages', x: 15, y: 50, type: 'input' },
      { id: 'bootstrap', label: 'Bootstrap Grid', x: 40, y: 30, type: 'process' },
      { id: 'js', label: 'JavaScript Logic', x: 40, y: 70, type: 'process' },
      { id: 'nav', label: 'Navigation', x: 65, y: 50, type: 'process' },
      { id: 'ui', label: 'Event UI', x: 85, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['html', 'bootstrap'], ['html', 'js'],
      ['bootstrap', 'nav'], ['js', 'nav'], ['nav', 'ui']
    ],
  },
  {
    id: 'restaurant-website',
    title: 'Restaurant Website',
    filename: 'restaurant_site.html',
    category: 'Full-Stack',
    tagline: 'Responsive restaurant site with menu & clean UI',
    description: `A responsive restaurant website built during the early learning phase.
It includes structured navigation, menu display, and a clean user interface
showcasing core front-end development fundamentals.`,
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    highlights: [
      'Structured restaurant menu display',
      'Responsive layout with Bootstrap',
      'Clean navigation & section structure',
      'Foundational front-end project',
    ],
    github: 'https://github.com/Rahul-Roy27/Restaurant-website-.git',
    demo: null,
    color: '#ffaa00',
    architectureNodes: [
      { id: 'html', label: 'HTML Structure', x: 15, y: 50, type: 'input' },
      { id: 'css', label: 'CSS & Bootstrap', x: 40, y: 50, type: 'process' },
      { id: 'menu', label: 'Menu Section', x: 65, y: 30, type: 'process' },
      { id: 'nav', label: 'Navigation', x: 65, y: 70, type: 'process' },
      { id: 'ui', label: 'Restaurant UI', x: 85, y: 50, type: 'output' },
    ],
    architectureEdges: [
      ['html', 'css'], ['css', 'menu'], ['css', 'nav'],
      ['menu', 'ui'], ['nav', 'ui']
    ],
  },
];
