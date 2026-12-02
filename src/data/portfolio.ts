export interface SocialLink {
  platform: 'Twitter' | 'Github' | 'Linkedin' | 'Instagram';
  url: string;
  username: string;
}

export interface ExperienceItem {
  company: string;
  title: string;
  location: string;
  type: string;
  startMonth: string;
  startDay: string;
  startYear: string;
  endLabel: string;
  resumeDateRange: string;
  isCurrent: boolean;
  description: string;
  resumeBullets: string[];
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  dateRange: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  codeUrl?: string;
  techStack: string[];
  role?: string;
  highlights?: string[];
  impact?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  field: string;
  location?: string;
  dateRange: string;
  grade?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issueDate: string;
  resumeDate?: string;
  description?: string;
  expiryDate?: string;
}

export interface PublicationItem {
  title: string;
  description?: string;
  publisher: string;
  date: string;
  resumeDate?: string;
  videoUrl?: string;
  author?: string;
  image: string;
  url: string;
}

export const portfolioData = {
  firstName: 'Kshitij',
  name: 'Kshitij Singh',
  title: 'Engineering Manager',
  bio: "I'm a tech geek who loves to write about programming, tech hacks, and platform guides. Building tools that make developer's life easier.",
  location: 'Bangalore, India',
  phone: '+91-9005367937',
  languages: ['English', 'Hindi'],
  emailUser: 'chatkshitij',
  emailDomain: 'gmail.com',
  emailDisplay: 'chatkshitij[@]gmail.com',
  website: 'https://ikshitij.com',
  siteUrl: 'https://ikshitij.com',
  avatar: '/assets/kshitij.png',
  resumeUrl: '/resume',
  staticResumeUrl: '/assets/kshitij_resume.pdf',
  summary:
    "Experienced Engineering Manager with over 8 years in software development. Led the creation of a multiple high impact microservice at Zepto, improving customer experience and business metrics. I bring a strong foundation in micro-services architecture and agile methodologies to enhance team's performance and project outcomes.",
  socialLinks: [
    {
      platform: 'Twitter',
      url: 'https://x.com/codingkshitij',
      username: 'codingkshitij',
    },
    {
      platform: 'Github',
      url: 'https://github.com/singhkshitij',
      username: 'https://github.com/singhkshitij',
    },
    {
      platform: 'Linkedin',
      url: 'https://www.linkedin.com/in/ikshitijsingh/',
      username: 'ikshitijsingh',
    },
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/codingkshitij/',
      username: 'codingkshitij',
    },
  ] satisfies SocialLink[],
  experience: [
    {
      company: 'Zepto',
      title: 'Engineering Manager',
      location: 'Bangalore, India',
      type: 'Full-time',
      startMonth: 'Apr',
      startDay: '01',
      startYear: '2025',
      endLabel: 'Present',
      resumeDateRange: '04/2025 – present',
      isCurrent: true,
      description:
        'Building entire in-house customer support stack using AI powered customer support agents. Worked on coupons, campaign, Zepto wallet and payments system during the 0-1 journey of business. Skilled at aligning technical strategy with business goals, optimizing system performance, while implementing best practices. Interviewed 300+ candidates across various engineering and support roles. Manage team of 9–10 members.',
      resumeBullets: [
        'Building entire in-house customer support stack using AI powered customer support agents.',
        'Worked on coupons, campaign, Zepto wallet and payments system during the 0-1 journey of business.',
        'Skilled at aligning technical strategy with business goals, optimizing system performance, while implementing best practices.',
        'Interviewed 300+ candidates across various engineering and support roles.',
        'Manage team of 9–10 members.',
      ],
      highlights: [
        'Managed team of 9-12 engineers',
        'Build Customer support stack from scratch',
      ],
      skills: ['Golang', 'Javascript', 'Java', 'Postgres', 'MongoDB'],
    },
    {
      company: 'Zepto',
      title: 'Technical Lead',
      location: 'Bangalore, India',
      type: 'full-time',
      startMonth: 'Oct',
      startDay: '01',
      startYear: '2023',
      endLabel: 'to Mar 2025',
      resumeDateRange: '10/2023 – 03/2025',
      isCurrent: false,
      description:
        'Lead the development of multiple Backend systems from scratch. These systems power Homepage and Layouts, entire Product Catalog and Pricing across Zepto app. Build scalable Backend systems to handle 100K+ rpm throughput and potentially higher. Lead average team size: 22-24 members.',
      resumeBullets: [
        'Lead the development of multiple Backend systems from scratch. These systems power Homepage and Layouts, entire Product Catalog and Pricing across Zepto app.',
        'Build scalable Backend systems to handle 100K+ rpm throughput and potentially higher.',
        'Lead average team size: 22-24 members.',
      ],
      highlights: ['Led team of 22-25 engineers'],
      skills: ['Golang', 'Postgres', 'MongoDB'],
    },
    {
      company: 'Zepto',
      title: 'Senior Software Engineer',
      location: 'Bangalore, India',
      type: 'full-time',
      startMonth: 'Mar',
      startDay: '01',
      startYear: '2022',
      endLabel: 'to Sep 2023',
      resumeDateRange: '03/2022 – 09/2023',
      isCurrent: false,
      description:
        'Worked on 0-1 journey of Zepto, building Zepto monolith backend service. Worked to build Coupons f/w, Bank offers, Campaign stack. Build Zepto wallet. Team size: 18 Engg members.',
      resumeBullets: [
        'Worked on 0-1 journey of Zepto, building Zepto monolith backend service.',
        'Worked to build Coupons f/w, Bank offers, Campaign stack.',
        'Build Zepto wallet.',
        'Team size: 18 Engg members.',
      ],
      highlights: [],
      skills: [],
    },
    {
      company: 'Gojek',
      title: 'Product Engineer',
      location: 'Bangalore, India',
      type: 'full-time',
      startMonth: 'Nov',
      startDay: '01',
      startYear: '2019',
      endLabel: 'to Feb 2022',
      resumeDateRange: '11/2019 – 02/2022',
      isCurrent: false,
      description:
        'Project - Driver Allocation ( Customer Driver Matchmaking System ). Responsibility to creating and maintaining a system to match customers with efficient drivers across 4 countries. This supported multiple business usecases such as cab discovery, food delivery, medicine delivery etc.',
      resumeBullets: [
        'Project - Driver Allocation ( Customer Driver Matchmaking System ).',
        'Responsibility to creating and maintaining a system to match customers with efficient drivers across 4 countries. This supported multiple business usecases such as cab discovery, food delivery, medicine delivery etc.',
        'Countries of presence - Indonesia, Thailand, Singapore, Vietnam.',
      ],
      highlights: [],
      skills: [
        'Golang',
        'Clojure',
        'JAVA',
        'SQL',
        'PostgreSQL',
        'NoSQL',
        'GCP',
        'Cljs',
        'Extreme Programming',
        'Clean code',
        'Docker',
        'Kubernetes',
        'Git',
      ],
    },
    {
      company: 'Nokia Solutions and Networks',
      title: 'R&D Engineer',
      location: 'Bangalore, India',
      type: 'full-time',
      startMonth: 'Mar',
      startDay: '01',
      startYear: '2018',
      endLabel: 'to Oct 2019',
      resumeDateRange: '03/2018 – 10/2019',
      isCurrent: false,
      description:
        'Project - CEMoD (Customer Experience Management on Demand). A Big data based Analytics product that derives customer experience based on some KPIs for Telecom Providers. Breaking down legacy monolithic software into microservices.',
      resumeBullets: [
        'Project - CEMoD (Customer Experience Management on Demand).',
        'A Big data based Analytics product that derives customer experience based on some KPIs for Telecom Providers.',
        'Clients — AMX Argentina, U.S. Cellular, MTN Nigeria, Vodafone Idea India etc.',
        'Breaking down legacy monolithic software into microservices.',
      ],
      highlights: [],
      skills: [
        'Full Stack Web Development',
        'JavaScript',
        'jQuery',
        'CSS',
        'HTML',
        'Spring boot',
        'JAVA',
        'SQL',
        'ReactJS',
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: 'Swapcode',
      description:
        'The AI-powered development suite that helps you write, convert, and debug code 10x faster',
      dateRange: '2025 - 2025',
      image: '/assets/projects/swapcode.png',
      imageAlt: 'Swapcode AI',
      liveUrl: 'https://swapcode.ai',
      techStack: ['Nextjs', 'Golang', 'MongoDB'],
      role: 'Founder',
      highlights: ['Acquired 2000 users', 'Acquired 10 paying customers'],
      impact: ['Did $500 in revenue with 90% profit margin'],
    },
    {
      title: 'SuperDMs',
      description:
        'Bulk Twitter DMs SAAS platform for efficient communication',
      dateRange: '2023 - 2023',
      image: '/assets/projects/superdms.avif',
      imageAlt: 'SuperDMs',
      liveUrl: 'https://www.producthunt.com/posts/superdms',
      techStack: ['NextJS', 'Golang', 'Postgres'],
    },
    {
      title: 'My Landing Page',
      description: 'Minimal reusable portfolio page',
      dateRange: '2020 - Present',
      image: '/assets/projects/my-landing-page.png',
      imageAlt: 'My Landing Page',
      liveUrl: 'https://singhkshitij.github.io/My-Landing-Page/',
      codeUrl: 'https://github.com/singhkshitij/My-Landing-Page',
      techStack: ['ReactJs', 'Vercel'],
    },
    {
      title: 'Fantastic Portfolios',
      description: 'Turn Your Resume Into a Fantastic Portfolio',
      dateRange: '2025 - Present',
      image: '/assets/projects/fantastic-portfolios.png',
      imageAlt: 'Fantastic Portfolios',
      liveUrl: 'https://fantasticportfolios.com',
      techStack: ['NextJs', 'MongoDB', 'Postgres', 'Cloudflare', 'Golang'],
    },
    {
      title: 'Learn with Kshitij',
      description:
        'HLD + LLD system design notes for engineering interviews. 300+ topics covering high-level design, low-level design, networking, and agentic AI, each with diagrams, FAQ, and worked problems. Built for IC interviews from startup to FAANG.',
      dateRange: '2026 - Present',
      image: '/assets/projects/learn-with-kshitij.png',
      imageAlt: 'Learn with Kshitij',
      liveUrl: 'https://ikshitij.com/learn/',
      codeUrl: 'https://github.com/singhkshitij/hld-lld-system-design',
      techStack: [],
      role: 'Author',
    },
    {
      title: 'SocialCRM',
      description:
        'The AI social scheduler built for solo founders running 1–3 brands. No per-platform fees. Schedule your first post in 3 minutes.',
      dateRange: '2026 - Present',
      image: '/assets/projects/socialcrm.png',
      imageAlt: 'SocialCRM.org',
      liveUrl: 'https://socialcrm.org',
      techStack: [],
      role: 'Founder',
    },
  ] satisfies ProjectItem[],
  skills: [
    'Golang',
    'Python',
    'Postgres',
    'MongoDB',
    'Redis',
    'Kafka',
    'JAVA',
    'AWS cloud services',
    'Microservices',
    'Monolith',
    'GRPC based communication',
    'LLMs based AI chatbots',
    'Docker',
    'Kubernetes',
    'Git',
    'Grafana',
    'JIRA',
    'Agile sprints',
    'RAG',
    'AI Agents',
  ],
  education: [
    {
      degree: 'PG Diploma',
      institution: 'Centre For Development Of Advanced Computing , ACTS',
      field: 'Mobile Computing',
      location: 'Pune',
      dateRange: 'Mar 2017 - Mar 2018',
      grade: '67.5%',
    },
    {
      degree: 'B.Tech',
      institution: 'Ambalika Inst. of Management & Technology',
      field: 'Computer Science',
      location: 'Lucknow',
      dateRange: 'Jan 1 - Present',
      grade: '72.93%',
    },
    {
      degree: 'Schooling',
      institution: "St. Peter's College",
      field: 'Science',
      location: 'Raebareli',
      dateRange: 'Jan 1 - Present',
      grade: '73.28% (10th) & 71% (12th)',
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      name: 'Certificate of Excellence',
      issuer: 'Nokia',
      issueDate: 'May 2019',
      resumeDate: '05/2019',
      description: 'Recognised for successfully bringing POC work to Production.',
      expiryDate: 'Jan 1',
    },
    {
      name: 'Star Performer of the Batch',
      issuer: 'HPES INDIA',
      issueDate: 'Jul 2016',
      resumeDate: '07/2016',
      description: 'For developing one of the projects during Android training at HP.',
      expiryDate: 'Jan 1',
    },
  ] satisfies CertificationItem[],
  publications: [
    {
      title: "Spoke at MongoDB's Annual Event",
      description:
        "Represented Zepto in MongoDB's annual event and talked about MongoDB usage pattern. Was also featured in MongoDB's tech blog.",
      publisher: 'MongoDB',
      date: '11/11/2024',
      resumeDate: '11/2024',
      videoUrl: 'https://www.youtube.com/watch?v=F7NdLrmxnx8&t=6s',
      author: 'MongoDB',
      image: '/assets/publications/mongodb-event.png',
      url: 'https://www.mongodb.com/company/blog/innovation/commerce-scale-zeptoreduces-latency-by-40-percent-mongodb',
    },
    {
      title: 'What Happens When Zepto Gets Hit With a Traffic Tsunami?',
      description:
        'Published a blog around scalability and availability - Talked about how Zepto handles spiky traffic and ensures 99.99% uptime.',
      publisher: 'Zepto TechXpress',
      date: '08/05/2025',
      resumeDate: '05/2025',
      image: '/assets/publications/traffic-tsunami.webp',
      url: 'https://blog.zeptonow.com/what-happens-when-zepto-gets-hit-with-a-traffic-tsunami-6724578d30e4',
    },
    {
      title: "Featured on Zepto's Official Linkedin Page",
      publisher: 'Linkedin',
      date: '08/10/2024',
      author: 'Zepto',
      image: '/assets/publications/zepto-linkedin.png',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7239545314498506752/',
    },
    {
      title: "CTO's Credibility Callout",
      publisher: 'Linkedin',
      date: '08/01/2024',
      author: 'Nikhil Mittal',
      image: '/assets/publications/cto-callout.png',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7333718767283163137/',
    },
  ] satisfies PublicationItem[],
};
