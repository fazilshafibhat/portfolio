// ─────────────────────────────────────────────────────────────
//  Edit this file to personalise your portfolio.
//  Every section of the site reads its content from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Fazil',
  initials: 'FB',
  role: 'Full Stack Developer',
  headline: 'Full Stack Developer | Node.js · React.js · Next.js · Generative AI', // typed out in the hero
  tagline:
    'Backend-focused Full Stack Developer with 4+ years of experience building scalable web apps with Node.js, NestJS, React and Next.js. I also ship production Generative AI features like RAG pipelines, AI agents and real-time voice assistants.',
  location: 'Jammu & Kashmir, India',
  email: 'fazilshafi02@gmail.com',
  phone: '+91 9797688788',
  resumeUrl: '/Fazil-Shafi-Bhat-Resume.pdf', // file lives in /public
  resumeFileName: 'Fazil Shafi Bhat_4YOE.pdf', // name it is saved as when downloaded
  available: true,
  socials: [
    { label: 'GitHub', url: 'https://github.com/fazilshafibhat' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fazil-shafi-2a6353211/' },
  ],
};

export const about = {
  paragraphs: [
    "I'm a backend-focused Full Stack Developer with 4+ years of experience building scalable web applications with Node.js, NestJS, React.js, Next.js and TypeScript.",
    'I build REST APIs, microservices and AWS cloud-native systems, and I ship production Generative AI features such as RAG pipelines, AI agents and real-time voice assistants. I am strong in system design and database modeling, and I enjoy mentoring developers and leading code reviews.',
  ],
  stats: [
    { value: '4+', label: 'Years experience' },
    { value: '200+', label: 'Orders/day on my APIs' },
    { value: '50%', label: 'Faster API responses' },
  ],
};

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript'] },
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query'],
  },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'REST APIs',
      'GraphQL',
      'Socket.IO',
      'Prisma',
      'Sequelize',
      'Mongoose',
    ],
  },
  {
    group: 'Generative AI',
    items: [
      'OpenAI',
      'RAG',
      'Embeddings',
      'Pinecone',
      'pgvector',
      'OpenAI Agents SDK',
      'Vercel AI SDK',
      'Guardrails',
      'Structured Output',
      'Mem0',
    ],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'DynamoDB'],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'AWS Lambda',
      'S3',
      'EC2',
      'API Gateway',
      'EventBridge',
      'OpenSearch',
      'AWS CDK',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'GitHub Actions',
    ],
  },
  {
    group: 'Architecture',
    items: [
      'System Design',
      'Microservices',
      'Event-Driven Architecture',
      'RabbitMQ',
      'Inngest',
      'Caching',
      'OAuth/MFA',
    ],
  },
];

export const projects = [
  {
    title: 'NotePilot: AI Research Assistant',
    description:
      "Answers questions from your PDFs, websites and YouTube videos with cited sources. An Inngest pipeline chunks and embeds content into Pinecone; streaming RAG chat adds scoped retrieval, web search and long-term memory (Mem0), plus AI-generated quizzes, flashcards and mind maps.",
    tags: ['Next.js', 'Express.js', 'PostgreSQL', 'Pinecone', 'OpenAI', 'Inngest'],
    live: 'https://notepilot.fazilshafi.com/',
    code: 'https://github.com/fazilshafibhat/NotePilot',
    featured: true,
  },
  {
    title: 'Voice Agent: Real-Time AI Voice Assistant',
    description:
      'A browser voice assistant that streams LLM replies over server-sent events and speaks each sentence as soon as it is ready, with parallel text-to-speech and ordered playback. Barge-in stops playback and cancels requests when you speak; API keys stay server-side behind an access-code gate.',
    tags: ['Next.js', 'TypeScript', 'OpenAI', 'Web Speech API'],
    live: 'https://voiceagent.fazilshafi.com/',
    code: 'https://github.com/fazilshafibhat/Voice-Agent',
    featured: true,
  },
  {
    title: 'AI Pitch Deck: Agent-Powered Deck Generator',
    description:
      'Turns a one-sentence startup idea into an investor-ready deck with charts, AI images and PPTX/PDF export. A multi-agent workflow with input/output guardrails and Zod-validated output runs as retryable Inngest background jobs.',
    tags: ['Next.js', 'OpenAI', 'Inngest', 'PostgreSQL', 'Prisma', 'ImageKit'],
    live: 'https://aipitchdeck.fazilshafi.com/',
    code: 'https://github.com/fazilshafibhat/AI-Pitch-Deck',
    featured: true,
  },
  {
    title: 'Halal Nation: Meat Delivery Platform API',
    description:
      'REST APIs handling 200+ orders a day across 3 outlets for customer, admin, driver and POS apps. Razorpay payments with webhooks, wallet and COD; real-time order and driver tracking over JWT-authenticated Socket.IO with FCM alerts; zone-based delivery fees via Google Maps; Twilio OTP login and role-based access for 5 staff roles.',
    tags: ['Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'Socket.IO', 'Razorpay'],
    live: 'https://halalnation.in/',
    code: null, // private repository
  },
];

export const experience = [
  {
    role: 'Associate Software Engineer',
    company: 'SoftProdigy System Solutions, Mohali',
    period: 'Aug 2022 to Present',
    points: [
      'Built full-stack features for client products in fintech, marketplace, logistics and automation with Node.js, Express.js, NestJS and React.js.',
      'Built a NestJS/MongoDB loan platform with Stripe payments and Socket.IO updates; Redis caching cut database load by 40% and response times by 50%.',
      'Built chef marketplace booking APIs with MongoDB aggregation, improving retrieval efficiency by 35% and cutting latency by 50%.',
      'Engineered a courier delivery backend (Express.js, MySQL) with real-time tracking, reducing processing time by 30% and scaling to 50% more orders.',
      'Developed a microservices RPA dashboard (Docker, Kubernetes) integrating UiPath, Datadog and Dynatrace, with a rule engine and event-driven alerts.',
      'Architected serverless AWS solutions (Lambda, API Gateway, EventBridge) and MFA/OAuth authentication; mentored junior developers and led code reviews.',
    ],
  },
  {
    role: 'B.Tech, Computer Science & Engineering',
    company: 'Baba Ghulam Shah Badshah University, Rajouri',
    period: 'Aug 2016 to Jul 2020',
    points: ['Graduated in Computer Science & Engineering.'],
  },
];

// Contact form delivery (https://web3forms.com, free).
// The access key is read from VITE_WEB3FORMS_KEY in the .env file (see .env.example).
// Messages from the form arrive in the inbox the key was created for.
// If the key is missing, the form falls back to opening the visitor's email app.
export const contactForm = {
  accessKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
};
