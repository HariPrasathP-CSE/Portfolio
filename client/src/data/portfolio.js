export const portfolioData = {
  seo: {
    title: 'Hari Prasath P | Cloud Computing and DevOps Portfolio',
    description:
      'Portfolio of Hari Prasath P — Computer Science Engineering student focused on cloud computing, Docker containerization, Python backends, and APIs.',
  },

  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'learning', label: 'Currently Learning' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'events', label: 'Events' },
    { id: 'contact', label: 'Contact' },
  ],

  personal: {
    name: 'Hari Prasath P',
    tagline: 'Aspiring Cloud Engineer | Cloud Computing | Docker | Python Backends',
    location: 'Coimbatore, Tamil Nadu, India',
    phone: '+91 8056574554',
    email: 'hariprasath5107@gmail.com',
    linkedin: 'https://www.linkedin.com/in/hari-prasath-04713032a/',
    github: 'https://github.com/HariPrasathP-CSE',
    resumeUrl: '/resume.pdf',
  },

  hero: {
    intro:
      "I build and deploy full-stack applications on the cloud, and I'm growing my skills in scalable cloud infrastructure.",
    statusLabel: 'Aspiring Cloud Engineer',
    terminalTitle: 'cloud-profile.sh',
    terminalLines: [
      { key: 'role', value: 'Aspiring Cloud Engineer' },
      { key: 'focus', value: 'Cloud Computing | Docker | Python Backends' },
      { key: 'deploy', value: 'Vercel · Render · MongoDB Atlas' },
    ],
    ctas: {
      projects: 'View Projects',
      resume: 'Download Resume',
      contact: 'Contact Me',
    },
  },

  about: {
    heading: 'About',
    summary:
      'Computer Science Engineering student at Kumaraguru College of Technology with a strong interest in Cloud Computing, cloud infrastructure, and deploying scalable applications. Hands-on experience building full-stack applications and deploying them on cloud platforms, with intermediate Python skills and experience designing REST APIs with authentication and database integration. Currently learning Python backend frameworks, embeddings, and deepening my cloud and DevOps skills. Quick learner who enjoys problem-solving and teamwork.',
    quickFacts: [
      {
        id: 'location',
        label: 'Location',
        value: 'Coimbatore, Tamil Nadu, India',
      },
      {
        id: 'education',
        label: 'Education',
        value: 'B.E. CSE, Kumaraguru College of Technology (2024 – present)',
      },
      {
        id: 'focus',
        label: 'Focus',
        value: 'Cloud Computing and DevOps',
      },
    ],
  },

  skills: [
    {
      order: 1,
      category: 'Cloud Computing',
      level: 'deployment on Vercel, Render, and MongoDB Atlas (project experience)',
    },
    {
      order: 2,
      category: 'Docker / DevOps',
      level: 'containerization',
    },
    {
      order: 3,
      category: 'Python',
      level: 'Intermediate',
    },
    {
      order: 4,
      category: 'Python Backends (FastAPI/Flask)',
      level: 'Beginner',
    },
    {
      order: 5,
      category: 'APIs',
      level: 'REST API design, JWT authentication, role-based access control (built with Node.js)',
    },
    {
      order: 6,
      category: 'SQL',
      level: 'Basic queries',
    },
    {
      order: 7,
      category: 'Databases',
      level: 'MongoDB (project experience)',
    },
    {
      order: 8,
      category: 'Embeddings',
      level: 'Beginner',
    },
    {
      order: 9,
      category: 'Other languages',
      level: 'C++ (Intermediate), C (Beginner)',
    },
    {
      order: 10,
      category: 'Frontend',
      level: 'HTML, CSS, JavaScript (Beginner), React.js',
    },
    {
      order: 11,
      category: 'Tools',
      level: 'Git',
    },
  ],

  currentlyLearning: [
    'Cloud infrastructure and scalable application deployment',
    'Docker and containerized deployments',
    'Building Python backends with FastAPI',
    'Text embeddings and vector similarity search',
    'Deepening SQL (joins, indexing, schema design)',
  ],

  projects: [
    {
      id: 'udhaarbook',
      title: 'UdhaarBook – Digital Credit Ledger Management System',
      shortTitle: 'UdhaarBook',
      subtitle: 'Digital Credit Ledger Management System',
      stackLabel: 'MERN | Vercel | Render | MongoDB Atlas',
      stack: ['MERN', 'Vercel', 'Render', 'MongoDB Atlas'],
      description:
        'Full-stack app for shopkeepers and customers to manage credit transactions transparently.',
      features: [
        'JWT authentication',
        'role-based access control',
        'FIFO payment settlement logic',
        'dispute resolution workflow',
        'automated reminders',
        'transaction tracking',
      ],
      cloudDeployment: {
        summary:
          'Frontend hosted on Vercel, backend API hosted on Render, and database hosted on MongoDB Atlas.',
        connection:
          'The React frontend on Vercel sends authenticated HTTPS REST API requests with JWT tokens to the Node.js and Express backend on Render, which processes business logic and persists records in MongoDB Atlas.',
        frontend: 'Vercel',
        backend: 'Render',
        database: 'MongoDB Atlas',
        tiers: [
          {
            role: 'Frontend',
            platform: 'Vercel',
            detail: 'Hosts the React web application and serves client assets over HTTPS.',
          },
          {
            role: 'Backend API',
            platform: 'Render',
            detail: 'Runs the Node.js & Express REST API and handles auth and ledger workflows.',
          },
          {
            role: 'Database',
            platform: 'MongoDB Atlas',
            detail: 'Stores shopkeeper, customer, ledger, settlement, and dispute data.',
          },
        ],
      },
      backendHighlights: [
        'JWT authentication',
        'Role-based access control',
        'REST API design',
        'FIFO settlement logic',
        'Dispute resolution',
        'Automated reminders',
      ],
      architectureFlow: [
        { id: 'user', label: 'User', detail: 'Web Browser' },
        { id: 'frontend', label: 'Frontend (Vercel)', detail: 'React App' },
        { id: 'backend', label: 'Backend API (Render)', detail: 'Node.js + Express' },
        { id: 'database', label: 'MongoDB Atlas', detail: 'Cloud Database' },
      ],
      links: {
        // Placeholder URLs — replace with your actual deployed demo and repository URLs
        liveDemo: 'https://your-udhaarbook-demo.vercel.app',
        github: 'https://github.com/HariPrasathP-CSE/your-udhaarbook-repo',
      },
    },
  ],

  comingSoonProject: {
    badge: 'Coming Soon',
    title: 'Next Cloud & Backend Project',
    description:
      'Upcoming project slot in portfolio.js — new entries added to projects will render here automatically.',
  },

  education: [
    {
      degreeOrLevel: 'B.E. CSE',
      institution: 'Kumaraguru College of Technology',
      period: '2024 – present',
    },
    {
      degreeOrLevel: 'High School',
      institution: 'Sri Ramana Vidyalaya',
      period: '2021–2023',
    },
    {
      degreeOrLevel: 'Elementary School',
      institution: 'Sri Ramana Vidyalaya',
      period: '2014–2021',
    },
  ],

  events: {
    summary: 'Attended 2 hackathons and 1 intercollege event.',
    items: [
      { label: 'Hackathons', count: 2 },
      { label: 'Intercollege Event', count: 1 },
    ],
  },

  contact: {
    heading: 'Contact',
    email: 'hariprasath5107@gmail.com',
    phone: '+91 8056574554',
    location: 'Coimbatore, Tamil Nadu, India',
    linkedin: 'https://www.linkedin.com/in/hari-prasath-04713032a/',
    github: 'https://github.com/HariPrasathP-CSE',
    formFields: ['name', 'email', 'subject', 'message'],
  },
};

export default portfolioData;
