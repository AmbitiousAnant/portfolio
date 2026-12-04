import type {
  AchievementItem,
  CapabilityPanel,
  CertificationItem,
  ExperienceItem,
  NavItem,
  SkillGroup,
} from '@/types/portfolio';

export const IDENTITY = {
  name: 'Anant Thakkur',
  firstName: 'ANANT',
  lastName: 'THAKKUR.',
  headline: 'AI/ML Developer | Python Backend | Agentic AI',
  education: {
    institution: 'ABES Engineering College',
    city: 'Ghaziabad',
    degree: 'B.Tech Computer Science and Engineering (Data Science)',
    shortDegree: 'B.Tech CSE – Data Science',
    period: '2025–2029',
    cgpa: '9.07/10',
  },
  location: 'Delhi NCR, India',
  email: 'ananthakkur19@gmail.com',
  github: 'https://github.com/AmbitiousAnant',
  linkedin: 'https://linkedin.com/in/anant-thakkur-4b970437a',
  kaggle: 'https://www.kaggle.com/anantthakkur',
  resumeUrl: '/Anant_Thakkur_Resume.pdf',
  resumeFileName: 'Anant_Thakkur_Resume.pdf',
  positioning:
    'Python-based AI systems, LLM applications, backend engineering, multi-agent systems, machine learning and production-oriented software development.',
};

export const HERO_COPY = {
  label: 'ENGINEERING THE INTELLIGENT WEB',
  supportingHeadline: 'Building Intelligent Systems.',
  supportingSubheadline: 'Engineering Real-World Impact.',
  description:
    'AI/ML Developer focused on Python, LLM applications, agentic systems and backend engineering. Building practical AI products and exploring the intersection of machine intelligence and software architecture.',
  primaryCta: 'EXPLORE MY WORK',
  secondaryCta: 'VIEW GITHUB',
  statusLine:
    'Currently exploring Agentic AI, retrieval systems and production-oriented software.',
  availabilityBadge: 'B.TECH CSE (DS) · 2025–2029 · OPEN TO COLLABORATION',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', code: '00', href: '#home' },
  { id: 'about', label: 'ABOUT', code: '01', href: '#about' },
  { id: 'projects', label: 'PROJECTS', code: '02', href: '#projects' },
  { id: 'kaggle', label: 'KAGGLE', code: '03', href: '#kaggle' },
  { id: 'experience', label: 'EXPERIENCE', code: '04', href: '#experience' },
  { id: 'skills', label: 'SKILLS', code: '05', href: '#skills' },
  { id: 'achievements', label: 'ACHIEVEMENTS', code: '06', href: '#achievements' },
  { id: 'contact', label: 'CONTACT', code: '07', href: '#contact' },
];

export const ABOUT_CONTENT = {
  heading: 'ABOUT THE ENGINEER',
  paragraphs: [
    'I am a Computer Science undergraduate specializing in Data Science, interested in building intelligent systems that solve practical problems.',
    'My work spans machine learning, Python backend development, LLM applications, agentic AI and full-stack software.',
    'I enjoy understanding systems at both the algorithmic and architectural levels — from experimenting with machine learning models to developing functional products that people can actually use.',
  ],
  capabilities: [
    {
      code: '01',
      title: 'AI SYSTEMS',
      summary: 'Machine learning, neural networks, edge AI and model integration.',
      modules: ['Isolation Forest', 'Split-Conformal', 'TensorFlow Lite', 'MobileBERT'],
    },
    {
      code: '02',
      title: 'GENERATIVE AI',
      summary: 'LLMs, Transformers, LangChain, RAG and multi-agent architectures.',
      modules: ['LangChain', 'RAG', 'Multi-Agent LLM', 'Guardrails'],
    },
    {
      code: '03',
      title: 'BACKEND ENGINEERING',
      summary: 'Python, FastAPI, REST APIs, SQL and database-backed applications.',
      modules: ['Python', 'FastAPI', 'REST APIs', 'SQLCipher'],
    },
    {
      code: '04',
      title: 'PRODUCT DEVELOPMENT',
      summary: 'React, Next.js, Supabase, deployment and full-stack applications.',
      modules: ['Next.js', 'React.js', 'Supabase', 'Capacitor'],
    },
  ] satisfies CapabilityPanel[],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'ascendant-agents',
    number: '01',
    role: 'TECHNICAL LEAD',
    organization: 'ASCENDANT AGENTS — NSUT',
    period: '2026',
    track: 'Technical Leadership',
    kind: 'technical',
    summary:
      'Directed multi-agent LLM system design, integration architecture, and rapid execution during competitive engineering sprints.',
    highlights: [
      'Led technical architecture and development of multi-agent LLM orchestration workflows.',
      'Secured 2nd Prize at Ascendant Agents, NSUT.',
      'Coordinated technical integration and rapid prototyping across hackathon initiatives.',
    ],
  },
  {
    id: 'ecell-abes',
    number: '02',
    role: 'MARKETING & SPONSORSHIP MEMBER',
    organization: 'E-CELL, ABES ENGINEERING COLLEGE',
    period: '2026–PRESENT',
    track: 'Cross-Functional & Entrepreneurship',
    kind: 'leadership',
    summary:
      'Contributing to partnership outreach, ecosystem coordination, and campus entrepreneurship execution alongside engineering work.',
    highlights: [
      'Supported sponsor outreach, stakeholder coordination and promotional activities for campus entrepreneurship initiatives.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    code: 'LAYER 01',
    title: 'PROGRAMMING',
    subtitle: 'Core systems, algorithmic problem solving and typed application logic.',
    accent: 'ice',
    skills: [
      {
        name: 'Python',
        connectsTo: ['FastAPI', 'LangChain', 'Isolation Forest', 'TensorFlow Lite'],
        usedIn: ['SENTINEL V4', 'STAGE-0 RESEARCH'],
      },
      {
        name: 'SQL',
        connectsTo: ['Database Architecture', 'Supabase', 'SQLCipher'],
        usedIn: ['PRINT STUDIO', 'SENTINEL V4'],
      },
      {
        name: 'C++',
        connectsTo: ['Neural Networks', 'EDA'],
        usedIn: ['DSA / Competitive Programming'],
      },
      {
        name: 'JavaScript',
        connectsTo: ['React.js', 'Next.js', 'REST APIs'],
        usedIn: ['PRINT STUDIO', 'TRINETRA'],
      },
    ],
  },
  {
    id: 'backend-data',
    code: 'LAYER 02',
    title: 'BACKEND & DATA',
    subtitle: 'APIs, encrypted local persistence and relational schema architecture.',
    accent: 'cyan',
    skills: [
      {
        name: 'FastAPI',
        connectsTo: ['Python', 'REST APIs', 'Guardrails', 'Split-Conformal Calibration'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'REST APIs',
        connectsTo: ['FastAPI', 'Next.js', 'React.js'],
        usedIn: ['SENTINEL V4', 'TRINETRA'],
      },
      {
        name: 'Supabase',
        connectsTo: ['SQL', 'Database Architecture', 'React.js'],
        usedIn: ['PRINT STUDIO'],
      },
      {
        name: 'SQLCipher',
        connectsTo: ['SQL', 'Capacitor', 'TensorFlow Lite'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'Database Architecture',
        connectsTo: ['SQL', 'Supabase', 'SQLCipher'],
        usedIn: ['PRINT STUDIO', 'SENTINEL V4'],
      },
    ],
  },
  {
    id: 'generative-ai',
    code: 'LAYER 03',
    title: 'GENERATIVE AI',
    subtitle: 'Orchestration, retrieval pipelines, model efficiency and safety controls.',
    accent: 'violet',
    skills: [
      {
        name: 'Transformers',
        connectsTo: ['MobileBERT', 'PEFT/LoRA', '4-bit Quantization'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'LangChain',
        connectsTo: ['Python', 'RAG', 'Multi-Agent LLM Systems'],
        usedIn: ['Agentic Workflows'],
      },
      {
        name: 'RAG',
        connectsTo: ['LangChain', 'Guardrails', 'FastAPI'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'Multi-Agent LLM Systems',
        connectsTo: ['LangChain', 'AI Harness', 'Guardrails', 'REST APIs'],
        usedIn: ['Ascendant Agents (NSUT)', 'TRINETRA'],
      },
      {
        name: 'AI Harness',
        connectsTo: ['Multi-Agent LLM Systems', 'Deterministic LLM Programming', 'Guardrails', 'REST APIs'],
        usedIn: ['TRINETRA', 'Ascendant Agents (NSUT)'],
        detail:
          'Evaluation and control layer managing stateless model routing, failover policies, and pre/post-flight telemetry.',
      },
      {
        name: 'Deterministic LLM Programming',
        connectsTo: ['AI Harness', 'Guardrails', 'FastAPI'],
        usedIn: ['TRINETRA', 'SENTINEL V4'],
        detail:
          'Wrapping non-deterministic LLM calls with deterministic PII scrubbing, rule-based routing, and schema validation.',
      },
      {
        name: 'PEFT/LoRA',
        connectsTo: ['Transformers', '4-bit Quantization'],
        usedIn: ['LLM Fine-Tuning Experiments'],
      },
      {
        name: '4-bit Quantization',
        connectsTo: ['Transformers', 'PEFT/LoRA', 'TensorFlow Lite'],
        usedIn: ['Edge Model Optimization'],
      },
      {
        name: 'Guardrails',
        connectsTo: ['RAG', 'Multi-Agent LLM Systems', 'FastAPI'],
        usedIn: ['SENTINEL V4', 'TRINETRA'],
      },
    ],
  },
  {
    id: 'machine-learning',
    code: 'LAYER 04',
    title: 'MACHINE LEARNING',
    subtitle: 'Statistical modeling, anomaly detection, calibration and edge inference.',
    accent: 'cyan',
    skills: [
      {
        name: 'Neural Networks',
        connectsTo: ['CNNs', 'Transformers', 'TensorFlow Lite'],
        usedIn: ['ML Research & Kaggle'],
      },
      {
        name: 'CNNs',
        connectsTo: ['Neural Networks', 'EDA'],
        usedIn: ['Deep Learning Experiments'],
      },
      {
        name: 'MobileBERT',
        connectsTo: ['Transformers', 'TensorFlow Lite'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'Isolation Forest',
        connectsTo: ['Python', 'Split-Conformal Calibration', 'EDA'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'Split-Conformal Calibration',
        connectsTo: ['Isolation Forest', 'FastAPI'],
        usedIn: ['SENTINEL V4', 'STAGE-0 RESEARCH'],
      },
      {
        name: 'TensorFlow Lite',
        connectsTo: ['MobileBERT', 'Capacitor', '4-bit Quantization'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'EDA',
        connectsTo: ['Python', 'Data Visualization', 'Isolation Forest'],
        usedIn: ['STAGE-0 RESEARCH', 'Aura EMG'],
      },
      {
        name: 'Data Visualization',
        connectsTo: ['EDA', 'Python', 'Split-Conformal Calibration'],
        usedIn: ['STAGE-0 RESEARCH', 'Aura EMG'],
        detail:
          'Spectral shift diagnostics, feature distribution audits, and uncertainty interval plotting.',
      },
    ],
  },
  {
    id: 'frontend-deployment',
    code: 'LAYER 05',
    title: 'FRONTEND & DEPLOYMENT',
    subtitle: 'Responsive web interfaces, mobile packaging and edge deployment.',
    accent: 'ice',
    skills: [
      {
        name: 'React.js',
        connectsTo: ['JavaScript', 'Tailwind CSS', 'Supabase'],
        usedIn: ['PRINT STUDIO'],
      },
      {
        name: 'Next.js',
        connectsTo: ['React.js', 'REST APIs', 'Vercel', 'Capacitor'],
        usedIn: ['SENTINEL V4', 'TRINETRA'],
      },
      {
        name: 'Tailwind CSS',
        connectsTo: ['React.js', 'Next.js'],
        usedIn: ['PRINT STUDIO', 'SENTINEL V4', 'TRINETRA'],
      },
      {
        name: 'Capacitor',
        connectsTo: ['Next.js', 'SQLCipher', 'TensorFlow Lite'],
        usedIn: ['SENTINEL V4'],
      },
      {
        name: 'Vercel',
        connectsTo: ['Next.js', 'React.js'],
        usedIn: ['PRINT STUDIO', 'TRINETRA'],
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'bharatcode',
    kind: 'award',
    title: '1st Place — BharatCode Build League 2026',
    category: 'Hackathon Award',
    metric: '145/175 pts · 100/100 Community',
    detail: 'Awarded top rank with collaborative team project TRINETRA.',
    sourceNote: 'Reconciles LinkedIn export entry "1st Prize at Build League 1" without duplicate listing.',
  },
  {
    id: 'ascendant-nsut',
    kind: 'award',
    title: '2nd Prize — Ascendant Agents, NSUT 2026',
    category: 'Agentic AI Award',
    metric: '2nd Prize',
    detail: 'Led technical architecture of multi-agent LLM orchestration workflows.',
    sourceNote: 'Resume-listed competition standing; official result certificate awaiting digital attachment.',
  },
  {
    id: 'kaggle-emg',
    kind: 'ranking',
    title: 'Kaggle VR Calibration-Free EMG Challenge (Aura / PiEEG)',
    category: 'ML Competition',
    metric: '#187 Notes · 225/406 Resume',
    detail:
      'Official Public LB 0.80248 / Private LB 0.67330 (31 submissions). Separate post-deadline V50 experiment reached 0.70421.',
    sourceNote:
      'Ranking conflict flagged for manual Kaggle leaderboard check (#187 in solution notes vs. 225/406 in earlier resume).',
  },
  {
    id: 'codechef',
    kind: 'ranking',
    title: 'CodeChef 2-Star',
    category: 'Competitive Programming',
    metric: 'Rating 1431',
    detail: 'Consistent algorithmic problem solving in timed contests.',
  },
  {
    id: 'leetcode',
    kind: 'ranking',
    title: 'LeetCode',
    category: 'Algorithms & Data Structures',
    metric: '171 solved · Rating 1390',
    detail: 'Structured practice across graphs, DP, trees and algorithmic optimization.',
  },
  {
    id: 'dsa-total',
    kind: 'ranking',
    title: '470+ DSA problems solved across platforms',
    category: 'Problem Solving',
    metric: '470+ Solved',
    detail: 'Cross-platform practice strengthening C++, Python and algorithmic fundamentals.',
  },
  {
    id: 'adobe-hackathon',
    kind: 'participation',
    title: 'Adobe University Hackathon 2026 — Round 2 Qualifier',
    category: 'Hackathon Participation',
    metric: 'Round 2 Qualifier',
    detail: 'Advanced past initial screening in the 2026 university innovation track.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-ai-foundations',
    category: 'Professional Certifications',
    issuer: 'Oracle (Listed in LinkedIn Export)',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    credentialDetail: 'Credential Link Pending',
    sourceLabel: 'LinkedIn Export · Certificate Pending',
  },
  {
    id: 'nasscom-eda',
    category: 'Technical Courses',
    issuer: 'Nasscom FutureSkills Prime',
    title: 'Exploratory Data Analysis',
    credentialDetail: 'Gold · 87%',
    sourceLabel: 'Resume & Portfolio Record',
  },
  {
    id: 'aws-ml',
    category: 'Technical Courses',
    issuer: 'AWS Academy',
    title: 'Machine Learning Foundations',
    credentialDetail: '20 hours',
    sourceLabel: 'Resume & Portfolio Record',
  },
  {
    id: 'nptel-ml',
    category: 'Technical Courses',
    issuer: 'NPTEL IIT Kharagpur',
    title: 'Introduction to Machine Learning',
    credentialDetail: '65% proctored score',
    sourceLabel: 'Resume & Portfolio Record',
  },
  {
    id: 'python-101-ds',
    category: 'Technical Courses',
    issuer: 'Issuer Pending Certificate Document',
    title: 'Python 101 for Data Science',
    credentialDetail: 'Course Record',
    sourceLabel: 'LinkedIn Export · Proof Pending',
  },
  {
    id: 'legacy-js-v7',
    category: 'Technical Courses',
    issuer: 'Issuer Pending Certificate Document',
    title: 'Legacy JavaScript Algorithms and Data Structures V7',
    credentialDetail: 'Course Record',
    sourceLabel: 'LinkedIn Export · Proof Pending',
  },
  {
    id: 'llm-project-learning',
    category: 'Technical Courses',
    issuer: 'Issuer Pending Certificate Document',
    title: 'LLM Based Project Learning',
    credentialDetail: 'Course Record',
    sourceLabel: 'LinkedIn Export · Title & Proof Pending',
  },
  {
    id: 'ibm-skillsbuild',
    category: 'Workshops & Seminars',
    issuer: 'IBM SkillsBuild & Edunet Foundation',
    title: 'Generative AI, IBM Cloud and Cybersecurity Seminar',
    credentialDetail: 'Seminar / Training Record',
    sourceLabel: 'Training Seminar',
  },
];

export const CONTACT_COPY = {
  heading: "LET'S BUILD SOMETHING INTELLIGENT.",
  description:
    "Interested in AI engineering, collaborative projects and building software that solves real-world problems? Let's connect.",
  footerCredit: 'Designed & Developed by Anant Thakkur.',
};
