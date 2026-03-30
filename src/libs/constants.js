// Color Palette - Dark Theme
export const colors = {
    bg: {
        primary: '#050510',    // Page background
        surface: '#0c0c1d',    // Cards, nav
        elevated: '#12122a',   // Hover states
    },
    teal: '#00e5cc',         // Primary CTA, glow
    violet: '#7b61ff',       // AI tags, badges
    coral: '#ff6b6b',        // Highlights, emphasis
    ink: '#e8eaf6',          // Text
    inkMuted: '#5a5a80',     // Secondary text
    border: '#1e1e38',       // Borders
};

// Typography
export const typography = {
    display: 'Syne, sans-serif',
    body: 'DM Sans, sans-serif',
    mono: 'JetBrains Mono, monospace',
};

// Breakpoints
export const breakpoints = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
};

// Hero Section Content
export const heroContent = {
    headline: 'Building AI Agents & Full-Stack Excellence',
    subheadline: 'Generative AI • Agentic Systems • MERN Stack',
    description:
        'Computer Science undergraduate crafting intelligent systems, from drag-and-drop AI platforms to real-time financial dashboards. Passionate about GenAI innovation and scalable web architecture.',
    ctas: [
        { label: 'View Projects', href: '#projects', variant: 'primary' },
        { label: 'Connect', href: '#contact', variant: 'secondary' },
    ],
};

// Tech Badges for Hero (floating)
export const heroBadges = [
    { text: 'React', delay: 0, duration: 3 },
    { text: 'Generative AI', delay: 0.5, duration: 3.5 },
    { text: 'Node.js', delay: 1, duration: 4 },
    { text: 'LLMs', delay: 1.5, duration: 4.5 },
    { text: 'MongoDB', delay: 2, duration: 5 },
    { text: 'Next.js', delay: 2.5, duration: 5.5 },
];

// Projects Data - Bento Box
export const projects = [
    {
        id: 1,
        title: 'Agentic AI Platform',
        description:
            'Drag-and-drop interface for creating AI agents. Build complex workflows visually with real-time execution, similar to n8n but AI-first.',
        longDescription:
            'Full-stack platform featuring a visual workflow builder, real-time agent execution, API integrations, and a custom Node.js runtime for AI tasks. MongoDB stores workflows, React front-end handles drag-and-drop, WebSocket connection for live updates.',
        tech: ['React', 'Node.js', 'MongoDB', 'WebSocket', 'Express', 'Next.js'],
        highlights: ['Full-stack architecture', 'Real-time collaboration', 'Visual programming'],
        github: 'https://github.com/yourusername/agentic-ai-platform',
        live: 'https://agentic-ai-demo.vercel.app',
        featured: true,
        gridSpan: 'lg:col-span-2 lg:row-span-2',
        gradient: 'from-violet-600/20 to-teal-600/20',
    },
    {
        id: 2,
        title: 'AI Resume Builder',
        description:
            'MERN stack app for intelligent resume generation. Input skills and projects; AI crafts tailored resumes for different job descriptions.',
        longDescription:
            'Built with React forms, Express backend, MongoDB for user data, and Claude/OpenAI integration for AI-powered resume tailoring. Features include template selection, real-time preview, and PDF export.',
        tech: ['React', 'Express', 'MongoDB', 'OpenAI API', 'Tailwind', 'PDF.js'],
        highlights: ['MERN architecture', 'AI integration', 'PDF export'],
        github: 'https://github.com/yourusername/ai-resume-builder',
        live: 'https://ai-resume-builder.vercel.app',
        featured: false,
        gridSpan: 'lg:col-span-1',
    },
    {
        id: 3,
        title: 'AI Stock Prediction Platform',
        description:
            'Financial dashboards with ML predictions. Custom MongoDB schemas for market data, real-time charts, and predictive analytics.',
        longDescription:
            'Real-time stock data integration, machine learning predictions using TensorFlow.js, interactive Recharts dashboards, and complex MongoDB aggregations for financial analysis.',
        tech: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js', 'Recharts', 'Express'],
        highlights: ['Real-time data', 'ML predictions', 'Complex DB schemas'],
        github: 'https://github.com/yourusername/ai-stock-prediction',
        live: 'https://stock-predictor-demo.vercel.app',
        featured: true,
        gridSpan: 'lg:col-span-2',
        gradient: 'from-teal-600/20 to-coral-600/20',
    },
    {
        id: 4,
        title: 'CryptoTracker & CodeMastery',
        description:
            'Portfolio tracker + learning hub. Real-time crypto data with a platform for mastering DSA and system design.',
        longDescription:
            'CryptoTracker integrates CoinGecko API for live prices and portfolio management. CodeMastery combines interactive problem-solving with community features.',
        tech: ['React', 'CoinGecko API', 'Firebase', 'Next.js', 'Tailwind'],
        highlights: ['API integration', 'Real-time updates', 'Scalable architecture'],
        github: 'https://github.com/yourusername/crypto-tracker',
        live: 'https://cryptotracker-demo.vercel.app',
        featured: false,
        gridSpan: 'lg:col-span-1',
    },
];

// Skills Data - Categorized
export const skills = {
    frontend: [
        'React',
        'Next.js',
        'JavaScript (ES6+)',
        'Tailwind CSS',
        'Framer Motion',
        'HTML5/CSS3',
    ],
    backend: [
        'Node.js',
        'Express',
        'MongoDB',
        'PostgreSQL',
        'REST APIs',
        'Authentication',
    ],
    ai_ml: [
        'Generative AI',
        'LLMs (GPT, Claude)',
        'Agentic AI',
        'TensorFlow.js',
        'Prompt Engineering',
        'RAG Systems',
    ],
    languages: ['JavaScript', 'C++', 'Python', 'SQL'],
};

// Marquee Skills (continuous scroll)
export const marqueeSkills = [
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'C++',
    'Python',
    'TensorFlow',
    'LLMs',
    'Generative AI',
    'Express',
    'Tailwind',
    'PostgreSQL',
    'WebSocket',
    'Framer Motion',
];

// About Me Content
export const aboutContent = {
    title: 'About Me',
    bio: `I'm a Computer Science undergraduate passionate about bridging AI innovation and full-stack development. My journey spans building intelligent agents, crafting responsive UIs, and designing scalable backends. 
  
I believe great software is beautiful, purposeful, and intelligent—whether it's a sleek interface or a robust API handling millions of requests. When I'm not coding, I'm exploring the latest in Generative AI, contributing to open-source, or experimenting with new technologies.`,
    highlights: [
        'GenAI & Agentic AI enthusiast',
        'Full-stack MERN developer',
        'Real-time systems architect',
        'UI/UX focused engineer',
    ],
};

// Social Links
export const socials = [
    {
        name: 'GitHub',
        url: 'https://github.com/yourusername',
        icon: 'github',
    },
    {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/yourusername',
        icon: 'linkedin',
    },
    {
        name: 'Twitter',
        url: 'https://twitter.com/yourusername',
        icon: 'twitter',
    },
    {
        name: 'Email',
        url: 'mailto:your.email@example.com',
        icon: 'mail',
    },
];

// Contact Section
export const contactContent = {
    title: "Let's Connect",
    description:
        'Have a project in mind or want to collaborate? Reach out! I\'m always excited to discuss AI, full-stack dev, or innovative ideas.',
    email: 'your.email@example.com',
    socials,
};

// Navigation
export const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

// Site Metadata
export const siteMetadata = {
    title: 'Yash | AI & Full-Stack Developer',
    description:
        'Computer Science student building intelligent AI agents and scalable web applications. Specializing in Generative AI, MERN stack, and full-stack development.',
    author: 'Yash',
    siteUrl: 'https://yash-portfolio.com',
    keywords: [
        'AI',
        'Generative AI',
        'Agentic AI',
        'Full-stack',
        'MERN',
        'React',
        'Next.js',
        'Node.js',
    ],
};
