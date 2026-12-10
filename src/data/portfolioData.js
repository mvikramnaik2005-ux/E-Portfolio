/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Edit this file to update personal information, skill proficiency levels,
 * project repository/demo URLs, certificate links, resume path, and contact form settings.
 */

export const portfolioData = {
  personal: {
    name: 'M Vikram Naik',
    displayName: 'M VIKRAM NAIK',
    initials: 'VN',
    role: '2nd Year B.Tech CSE (Artificial Intelligence & Machine Learning) Student',
    heroGreeting: "Hi, I'm M Vikram Naik",
    heroSubtitle: "I'm an AI & Machine Learning Engineering Student",
    heroIntro:
      'Passionate about building intelligent solutions, exploring emerging technologies, and developing innovative software applications.',
    location: 'Bengaluru, India',
    email: 'mvikramnaik2005@gmail.com',
    mobile: '+91 9448811574',
    mobileHref: 'tel:+919448811574',
    linkedin: 'https://www.linkedin.com/in/m-vikram-naik-703534399',
    github: 'https://github.com/mvikramnaik2005-ux',
    // To add your photograph:
    // 1. Place your image inside the `public/` folder (e.g., `public/profile.jpg`)
    // 2. Set `profileImage: '/profile.jpg'` below
    profileImage: '/profile.jpg',
    // To enable Resume download:
    // 1. Place your PDF inside the `public/` folder (e.g., `public/Vikram_Naik_Resume.pdf`)
    // 2. Set `resumeUrl: '/Vikram_Naik_Resume.pdf'` below
    resumeUrl: null,
    availabilityBadge: 'Open to Internships & AI/ML Opportunities',
  },

  about: {
    heading: 'About Me',
    tagline: 'Building a strong foundation in AI, Machine Learning & Software Engineering',
    paragraphs: [
      'I am a second-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.',
      'I am passionate about technology, programming, Artificial Intelligence, Machine Learning, and software development.',
      'I enjoy watching technology sessions, exploring new technologies, improving my programming skills, and participating in outdoor activities such as cricket.',
      'My goal is to become a skilled AI/ML Engineer and Software Developer.',
    ],
    highlights: [
      {
        label: 'Current Focus',
        value: 'AI, ML & Software Dev',
      },
      {
        label: 'University',
        value: 'REVA University, Bengaluru',
      },
      {
        label: 'Academic Year',
        value: '2nd Year B.Tech CSE (AI & ML)',
      },
      {
        label: 'Career Goal',
        value: 'AI/ML Engineer & Developer',
      },
    ],
  },

  education: [
    {
      id: 'btech',
      level: 'Current Education',
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Computer Science Engineering (Artificial Intelligence and Machine Learning)',
      institution: 'REVA University, Bengaluru',
      status: 'Currently Pursuing',
      scoreLabel: null,
      scoreValue: null,
      isCurrent: true,
    },
    {
      id: 'puc',
      level: 'Previous Education',
      degree: 'Pre-University Course (PUC)',
      specialization: null,
      institution: 'SVN PU College, H.B. Halli',
      status: 'Completed',
      scoreLabel: 'Percentage',
      scoreValue: '96.15%',
      isCurrent: false,
    },
  ],

  /**
   * Technical Skills
   * Note: `level` is intentionally `null` so no proficiency percentage is invented.
   * To display a custom percentage bar, replace `null` with a number from 0 to 100 (e.g., `level: 85`).
   */
  skills: [
    {
      id: 'c-programming',
      name: 'C Programming',
      category: 'Programming',
      icon: 'Terminal',
      level: null,
      statusText: 'Core Language',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Programming',
      icon: 'Code2',
      level: null,
      statusText: 'Core Language',
    },
    {
      id: 'html',
      name: 'HTML',
      category: 'Web Development',
      icon: 'FileCode2',
      level: null,
      statusText: 'Frontend Basics',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'Web Development',
      icon: 'Palette',
      level: null,
      statusText: 'Styling & Layout',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Web Development',
      icon: 'Braces',
      level: null,
      statusText: 'Web Interactivity',
    },
    {
      id: 'python-ds',
      name: 'Python for Data Science',
      category: 'Data & AI',
      icon: 'BarChart3',
      level: null,
      statusText: 'Data Science',
    },
    {
      id: 'ai',
      name: 'Artificial Intelligence',
      category: 'AI & ML',
      icon: 'BrainCircuit',
      level: null,
      statusText: 'Specialization',
    },
    {
      id: 'genai',
      name: 'Generative AI',
      category: 'AI & ML',
      icon: 'Sparkles',
      level: null,
      statusText: 'Emerging Tech',
    },
  ],

  /**
   * Projects
   * Repository details could not be fetched automatically, so these entries are
   * structured as editable placeholders without invented URLs or unverified features.
   * Update `description`, `techStack`, `repoUrl`, and `liveDemoUrl` with your exact project details.
   */
  projects: [
    {
      id: 'ideaforge-ai',
      title: 'IdeaForge AI – An AI-Powered Project Idea Generator',
      shortTitle: 'IdeaForge AI',
      projectType: 'AI-Powered Web Application',
      role: 'Database Architecture',
      contribution:
        'Contributed to the database design and architecture for the project using Supabase and PostgreSQL.',
      description:
        'IdeaForge AI is an AI-powered platform designed to help students, developers, and innovators discover creative and practical project ideas using Artificial Intelligence.',
      features: [
        "Generates personalized project ideas based on users' interests, skills, and available resources.",
        'Analyzes project originality using AI-powered web research.',
        'Helps users improve and refine existing project ideas.',
        'Generates technical development blueprints to guide project implementation.',
        'Evaluates project suitability through an AI-powered recommendation system.',
      ],
      techStack: [
        'React',
        'TypeScript',
        'Vite',
        'Supabase',
        'PostgreSQL',
        'Google Gemini API',
        'Tavily API',
        'Git',
        'GitHub',
      ],
      screenshots: [
        {
          src: '/projects/ideaforge-home.jpg',
          label: 'Landing View',
          alt: 'IdeaForge AI landing page interface',
        },
        {
          src: '/projects/ideaforge-discovery.jpg',
          label: 'Project Discovery',
          alt: 'IdeaForge AI multi-step project discovery workflow',
        },
        {
          src: '/projects/ideaforge-recommendations.jpg',
          label: 'Recommendations',
          alt: 'IdeaForge AI personalized project recommendations view',
        },
      ],
      icon: 'Sparkles',
      repoUrl: null,
      liveDemoUrl: 'https://idea-forge-ai-orpin.vercel.app/',
      isPlaceholder: false,
      featured: true,
    },
    {
      id: 'ai-project-idea-generator',
      title: 'AI-Powered Project Idea Generator',
      description:
        'Editable placeholder: Add your project summary, architecture, and key features from your GitHub repository.',
      techStack: [],
      repoUrl: null, // Example: 'https://github.com/mvikramnaik2005-ux/your-repo-name'
      liveDemoUrl: null, // Add a working demo URL only when deployed
      isPlaceholder: true,
    },
    {
      id: 'plantcare-ai',
      title: 'PlantCareAI – AI-Based Plant Disease Detection and Advisory System',
      description:
        'Editable placeholder: Add details on your AI model, dataset, advisory workflow, and repository link.',
      techStack: [],
      repoUrl: null,
      liveDemoUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'ipl-ticket-booking',
      title: 'IPL Ticket Booking Website',
      description:
        'Editable placeholder: Add your implementation details, pages, and repository link from GitHub.',
      techStack: [],
      repoUrl: null,
      liveDemoUrl: null,
      isPlaceholder: true,
    },
  ],

  /**
   * Certificates & Achievements
   * - Set `certificateUrl` or `certificateImage` on the IBM certificate to show it as Verified.
   * - Keep or edit the remaining achievements with issuing platforms, dates, and credential links.
   */
  certificates: [
    {
      id: 'ibm-python-ds',
      title: 'IBM – Python for Data Science Certificate',
      issuer: 'IBM',
      category: 'Certificate',
      description:
        'Foundational certification covering Python programming concepts applied to data science workflows.',
      certificateUrl: null, // Add your official credential / Credly URL here
      certificateImage: null, // Or place image in public/ and set e.g. '/certificates/ibm-python.png'
      isEditablePlaceholder: true,
    },
    {
      id: 'ai-achievement',
      title: 'Artificial Intelligence',
      issuer: 'Editable — Add Issuer / Course Provider',
      category: 'Achievement / Learning Track',
      description:
        'Editable entry: Add your Artificial Intelligence coursework, certification details, or completion link.',
      certificateUrl: null,
      certificateImage: null,
      isEditablePlaceholder: true,
    },
    {
      id: 'genai-achievement',
      title: 'Generative AI',
      issuer: 'Editable — Add Issuer / Course Provider',
      category: 'Achievement / Learning Track',
      description:
        'Editable entry: Add your Generative AI coursework, workshop, or credential link.',
      certificateUrl: null,
      certificateImage: null,
      isEditablePlaceholder: true,
    },
  ],

  interests: [
    {
      id: 'ai-ml',
      title: 'Artificial Intelligence and Machine Learning',
      description: 'Exploring intelligent models, data-driven problem solving, and real-world AI applications.',
      icon: 'Brain',
    },
    {
      id: 'new-tech',
      title: 'Exploring New Technologies',
      description: 'Keeping up with emerging developer tools, frameworks, and modern engineering workflows.',
      icon: 'Compass',
    },
    {
      id: 'tech-sessions',
      title: 'Watching Technology Sessions',
      description: 'Learning from developer talks, technical webinars, and AI engineering discussions.',
      icon: 'PlayCircle',
    },
    {
      id: 'programming',
      title: 'Programming and Problem Solving',
      description: 'Strengthening algorithmic thinking, writing clean code, and building software projects.',
      icon: 'Code',
    },
    {
      id: 'cricket',
      title: 'Cricket and Outdoor Sports',
      description: 'Staying active, building teamwork, and enjoying competitive outdoor cricket matches.',
      icon: 'Trophy',
    },
  ],

  /**
   * Contact Form Configuration
   * Supports Formspree (`formspreeEndpoint`) or Web3Forms (`web3formsAccessKey`),
   * or environment variables VITE_FORMSPREE_ENDPOINT / VITE_WEB3FORMS_KEY.
   * When left unconfigured, the form clearly discloses this and offers a mailto fallback.
   */
  contactConfig: {
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  },
};
