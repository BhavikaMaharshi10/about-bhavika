import type { PortfolioData } from '@/types';
import { env } from '@/config/env';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Bhavika Maharshi',
    title: 'Backend Engineer',
    tagline: [
      'Building scalable APIs,',
      'Cloud Infrastructure,',
      'and AI-powered Systems.',
    ],
    introduction:
      'Software Engineer with experience building cloud-native backend systems, Generative AI applications, and automation platforms.',
    summary:
      'Software Engineer with experience building cloud-native backend systems, Generative AI applications, and automation platforms using Python, JavaScript, AWS, PostgreSQL, and REST APIs. Hands-on experience developing LLM-powered solutions, prompt engineering workflows, AI-driven automation, and scalable software systems. Strong foundation in Retrieval Augmented Generation (RAG), agentic AI concepts, CI/CD pipelines, cloud deployments, and production support.',
    currentRole: 'Software Engineer',
    currentCompany: 'Tata Consultancy Services',
    email: 'bhavikamaharshi1008@gmail.com',
    phone: '+91-9352342588',
    location: 'Jaipur, India',
    profileImage: '/profile.png',
  },

  socialLinks: [
    { name: 'GitHub', url: env.githubUrl, icon: 'github' },
    { name: 'LinkedIn', url: env.linkedinUrl, icon: 'linkedin' },
    { name: 'LeetCode', url: env.leetcodeUrl, icon: 'leetcode' },
  ],

  heroTags: ['Backend', 'Cloud', 'AI', 'AWS', 'Python', 'Node.js', 'PostgreSQL', 'SQL', 'Django'],

  experience: [
    {
      id: 'tcs',
      role: 'Software Engineer',
      company: 'Tata Consultancy Services (TCS)',
      period: 'Apr 2025 — Present',
      type: 'full-time',
      highlights: [
        'Built and maintained scalable backend services and serverless workflows using Python, AWS Lambda, Step Functions, CloudFormation, CloudWatch, S3, and SQL — improving delivery velocity by 50%',
        'Built and maintained APIs using Django',
        'Developed an LLM-powered automation framework using Claude API to generate unit tests across 30+ repositories, increasing test coverage from 40% to 75%',
        'Applied prompt engineering, response validation, and evaluation techniques to improve reliability of AI-generated outputs',
        'Monitored and maintained 20+ production pipelines using CloudWatch, Jenkins CI/CD, and Control-M',
        'Collaborated with architects, stakeholders, and engineering teams through Agile ceremonies and rapid delivery cycles',
        'Served as primary on-call engineer, resolving 50+ production incidents across distributed systems',
      ],
      technologies: [
        'Python',
        'Django',
        'AWS Lambda',
        'Step Functions',
        'CloudFormation',
        'CloudWatch',
        'S3',
        'SQL',
        'Claude API',
        'Gen AI',
        'Jenkins',
        'Control-M',
      ],
      metrics: [
        { label: 'Unit Test Coverage', from: '40%', to: '75%' },
        { label: 'Repositories Automated', value: '30+', prefix: 'Across' },
        { label: 'Production Pipelines', value: '20+', prefix: 'Maintained' },
        { label: 'Incidents Resolved', value: '50+', prefix: 'Resolved' },
        { label: 'Delivery Velocity', value: '50%', prefix: 'Improved by' },
      ],
    },
    {
      id: 'spark-eighteen',
      role: 'Full Stack Engineering Intern',
      company: 'Spark Eighteen Lifestyle Pvt. Ltd.',
      period: 'Feb 2024 — Aug 2024',
      type: 'internship',
      highlights: [
        'Developed scalable backend services and REST APIs using Node.js, PostgreSQL, and Prisma ORM',
        'Reduced API response times by 30% through query optimization and middleware improvements',
        'Integrated Google, Microsoft, Jira, and Google Fit platforms using OAuth authentication workflows',
        'Collaborated with cross-functional teams to deliver enterprise-grade features in Agile environments',
      ],
      technologies: ['Node.js', 'PostgreSQL', 'Prisma', 'OAuth', 'REST APIs', 'Express.js'],
      metrics: [{ label: 'API Response Time', value: '30%', prefix: 'Reduced by' }],
    },
  ],

  projects: [
    {
      id: 'ai-job-search',
      title: 'AI-Powered Job Search Assistant',
      demoUrl: "https://my-finditai.vercel.app",
      description:
        'AI-powered job search assistant that analyzes user profiles and recommends relevant opportunities using LLMs',
      highlight: 'Python, OpenAI, RAG, Vector Search, Semantic Retrieval, Prompt Engineering',
      technologies: ['Python', 'OpenAI', 'RAG', 'Vector Search', 'Semantic Retrieval', 'Prompt Engineering'],
      githubUrl: `${env.githubUrl}/find-it-ai`,
      problem:
        'Job seekers struggle to find relevant positions from thousands of listings. Manual keyword matching misses semantic fit between profiles and job descriptions.',
      architecture: [
        'User profile ingestion and parsing pipeline',
        'Vector embeddings with OpenAI for semantic representation',
        'Vector database for similarity-based storage and retrieval',
        'RAG pipeline with retrieval optimization techniques',
        'Prompt engineering pipelines for recommendation quality',
        'Evaluation mechanisms to improve recommendation accuracy',
        'REST APIs and automated workflows for scalable job discovery',
      ],
      pipeline: ['Profile', 'Embedding', 'Vector DB', 'Retriever', 'LLM', 'Job Recommendation'],
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Platform (MERN Stack)',
      demoUrl: "https://aparna-mern-ecommerce-app.onrender.com/",
      githubUrl: `${env.githubUrl}/Aparna-mern-Ecommerce-app`,
      description:
        'Full-stack e-commerce platform with authentication, product catalog, shopping cart, and secure payments',
      highlight: 'MongoDB, Express.js, React.js, Node.js — Authentication, REST APIs, Payments',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Payments'],
      problem:
        'Need for a scalable e-commerce platform handling user authentication, product catalog management, shopping cart functionality, and secure payment workflows.',
      architecture: [
        'React.js frontend with component-based architecture',
        'Express.js REST API layer for order and user management',
        'MongoDB document store with optimized queries',
        'Authentication and session management',
        'Product lifecycle and catalog management',
        'Advanced search and category-based filtering',
        'Secure payment workflow integration',
      ],
      pipeline: ['Client', 'Express API', 'MongoDB', 'Auth Service', 'Payment Gateway', 'Response'],
    },
    {
      id: 'hrms',
      title: 'Employee Management Web App (HRMS)',
      description:
        'Human Resource Management System with employee management, attendance tracking, and RBAC',
      highlight: 'Node.js, PostgreSQL, Prisma — Employee Management, RBAC, Attendance, REST APIs',
      technologies: ['Node.js', 'PostgreSQL', 'Prisma', 'RBAC', 'REST APIs'],
      problem:
        'Organizations need centralized employee management with role-based access control, attendance tracking, and modular backend architecture.',
      architecture: [
        'Node.js REST API with modular backend architecture',
        'PostgreSQL relational database with optimized schemas',
        'Prisma ORM for type-safe database queries',
        'Authentication and authorization middleware',
        'RBAC for role-based access control',
        'Attendance tracking module with reporting',
      ],
      features: [
        'Employee management modules',
        'Role-based access control (RBAC)',
        'Attendance tracking and reporting',
        'Authentication and authorization',
        'Modular, scalable backend architecture',
      ],
    },
  ],

  skills: [
    {
      id: 'languages',
      name: 'Languages',
      icon: 'code',
      skills: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C++'],
    },
    {
      id: 'backend',
      name: 'Backend',
      icon: 'server',
      skills: ['Node.js', 'Express.js', 'Django', 'REST APIs', 'Microservices', 'JWT', 'OAuth'],
    },
    {
      id: 'databases',
      name: 'Databases',
      icon: 'database',
      skills: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Vector Databases'],
    },
    {
      id: 'cloud',
      name: 'Cloud & DevOps',
      icon: 'cloud',
      skills: [
        'AWS Lambda',
        'S3',
        'CloudFormation',
        'Step Functions',
        'CloudWatch',
        'Docker',
        'Jenkins CI/CD',
        'Control-M',
      ],
    },
    {
      id: 'ai',
      name: 'Generative AI',
      icon: 'brain',
      skills: [
        'LLMs',
        'RAG',
        'Prompt Engineering',
        'Agentic AI Workflows',
        'Claude API',
        'OpenAI API',
        'LLM Evaluation',
        'LangChain',
        'LangGraph',
        'AWS Bedrock',
      ],
    },
    {
      id: 'tools',
      name: 'Tools',
      icon: 'wrench',
      skills: ['Git', 'GitHub', 'Postman', 'Pytest', 'VS Code', 'DataGrip', 'PgAdmin'],
    },
  ],

  journey: [
    {
      id: 'education',
      title: 'Education',
      subtitle: 'LNM Institute of Information Technology',
      description:
        'B.Tech in Computer and Communication Engineering (2020–2024), Jaipur — strong foundation in algorithms, distributed systems, and software engineering.',
      icon: 'graduation',
    },
    {
      id: 'spark-intern',
      title: 'Full Stack Internship',
      subtitle: 'Spark Eighteen Lifestyle Pvt. Ltd.',
      description:
        'Built REST APIs with Node.js, PostgreSQL, and Prisma. Integrated OAuth with Google, Microsoft, Jira, and Google Fit. Reduced API response times by 30%.',
      icon: 'briefcase',
    },
    {
      id: 'tcs-role',
      title: 'Software Engineer at TCS',
      subtitle: 'Tata Consultancy Services',
      description:
        'Building serverless backend systems on AWS, LLM-powered test automation across 30+ repos, and serving as primary on-call for production incidents.',
      icon: 'server',
    },
    {
      id: 'genai',
      title: 'Generative AI Engineering',
      subtitle: 'LLM-Powered Automation',
      description:
        'RAG pipelines, prompt engineering, Claude API frameworks, response validation, and agentic AI workflows for production engineering automation.',
      icon: 'brain',
    },
    {
      id: 'future',
      title: 'Future Goals',
      subtitle: "What's Next",
      description:
        'Deepening expertise in distributed systems, AI infrastructure, system design, and building scalable products at world-class engineering organizations.',
      icon: 'rocket',
    },
  ],

  timeline: [
    { year: '2020', title: 'Started B.Tech', description: 'LNMIIT — Computer & Communication Engineering' },
    { year: 'Feb 2024', title: 'Spark Eighteen', description: 'Full Stack Engineering Intern' },
    { year: '2024', title: 'Graduated', description: 'B.Tech — Jaipur, India' },
    { year: 'Apr 2025', title: 'TCS', description: 'Software Engineer' },
    { year: '2025', title: 'AI Engineering', description: 'LLM automation & RAG at scale' },
    { year: 'Future', title: 'Next Chapter', description: 'Building at scale' },
  ],

  philosophy: [
    { id: 'scale', title: 'Build for Scale', description: 'Design systems that grow gracefully under load.', icon: 'trending' },
    { id: 'automation', title: 'Automation First', description: 'Automate repetitive tasks to focus on high-impact engineering.', icon: 'zap' },
    { id: 'readable', title: 'Readable Code', description: 'Code is read more than written — clarity is a feature.', icon: 'book' },
    { id: 'cloud', title: 'Cloud Native', description: 'Leverage cloud primitives for resilience and elasticity.', icon: 'cloud' },
    { id: 'ai', title: 'AI Augmented Development', description: 'Use AI as a force multiplier for engineering velocity and quality.', icon: 'sparkles' },
    { id: 'learning', title: 'Continuous Learning', description: 'Technology evolves — stay curious and adapt.', icon: 'refresh' },
    { id: 'reliability', title: 'Production Reliability', description: 'Ship with observability, testing, and incident readiness.', icon: 'shield' },
  ],

  aiCards: [
    { id: 'prompt', title: 'Prompt Engineering', description: 'Designing precise prompts with validation for reliable LLM outputs in production.', icon: 'message' },
    { id: 'rag', title: 'RAG', description: 'Retrieval-augmented generation with semantic search and retrieval optimization.', icon: 'search' },
    { id: 'eval', title: 'LLM Evaluation', description: 'Response validation and evaluation techniques for consistent AI-generated outputs.', icon: 'chart' },
    { id: 'claude', title: 'Claude API', description: 'LLM-powered automation framework generating unit tests across 30+ repositories.', icon: 'bot' },
    { id: 'openai', title: 'OpenAI API', description: 'Vector embeddings and completion APIs for intelligent recommendation systems.', icon: 'cpu' },
    { id: 'vector', title: 'Vector Databases', description: 'Semantic search, vector embeddings, and similarity retrieval at scale.', icon: 'database' },
    { id: 'agentic', title: 'Agentic AI', description: 'Multi-step agent workflows with LangChain and LangGraph.', icon: 'workflow' },
  ],

  github: {
    repositories: 24,
    stars: 18,
    commits: 847,
    languages: [
      { name: 'Python', percentage: 40, color: '#3572A5' },
      { name: 'JavaScript', percentage: 28, color: '#F1E05A' },
      { name: 'TypeScript', percentage: 18, color: '#3178C6' },
      { name: 'SQL', percentage: 14, color: '#336791' },
    ],
    contributions: generateContributions(),
  },

  contact: [
    {
      id: 'email',
      label: 'Email',
      value: 'bhavikamaharshi1008@gmail.com',
      url: 'mailto:bhavikamaharshi1008@gmail.com',
      icon: 'mail',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'bhavikamaharshi',
      url: env.linkedinUrl,
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'bhavikamaharshi',
      url: env.githubUrl,
      icon: 'github',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      value: 'bhavikamaharshi',
      url: env.leetcodeUrl,
      icon: 'code',
    },
    {
      id: 'resume',
      label: 'Resume',
      value: 'Download PDF',
      url: env.resumeUrl,
      icon: 'file',
    },
  ],

  loadingMessages: [
    'Initializing Portfolio...',
    'Loading Components...',
    'Compiling Backend Services...',
    'Connecting Cloud Infrastructure...',
    'Loading AI Modules...',
    'Portfolio Ready.',
  ],

  resumeUrl: env.resumeUrl,
};

function generateContributions(): number[][] {
  const weeks = 52;
  const days = 7;
  const grid: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const rand = Math.random();
      if (rand < 0.25) week.push(0);
      else if (rand < 0.5) week.push(1);
      else if (rand < 0.7) week.push(2);
      else if (rand < 0.85) week.push(3);
      else week.push(4);
    }
    grid.push(week);
  }
  return grid;
}
