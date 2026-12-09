export const navItems = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Architecting scalable backends & RAG-powered AI workflows",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Seamless remote collaboration across global time zones",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 5,
    title: "Currently building AI Agents & RAG pipelines with LangGraph",
    description: "The Inside Scoop",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 4,
    title: "Senior Full-Stack & AI Backend Engineer with 4+ years of experience.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 3,
    title: "My core stack",
    description: "Constantly evolving",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Looking for a Senior Backend / AI Engineer?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const skillCategories = [
  {
    id: "ai-genai",
    category: "AI & GenAI",
    skills: [
      "LLMs",
      "RAG (Retrieval-Augmented Generation)",
      "RAG Pipeline Integration",
      "Prompt Engineering",
      "Vector Search",
      "Document Chunking",
      "LangChain",
      "LangGraph",
      "Tool Calling",
      "Claude",
      "Gemini",
      "Cohere",
    ],
  },
  {
    id: "backend",
    category: "Backend",
    skills: [
      "Java",
      "Spring Boot",
      "JPA",
      "Microservices",
      "Node.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "JWT Auth",
      "Prisma ORM",
      "Convex",
      "Strapi",
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    skills: [
      "React",
      "Vite",
      "PWA",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    skills: [
      "AWS",
      "CI/CD",
      "Docker",
      "VPS Deployments",
      "Firebase FCM",
      "Sentry",
    ],
  },
  {
    id: "tools",
    category: "Tools",
    skills: [
      "Redis",
      "Kafka",
      "Git",
      "GitHub",
      "Prisma Migrations",
      "OneSignal",
      "DOCX / PDF Generation",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "ChatBook — AI Book & Persona Chat PWA",
    des: "End-to-end RAG pipeline with document chunking, embeddings, Convex Vector Search, dynamic persona prompting, and Admin/User RBAC.",
    img: "/p1.png",
    iconLists: ["/convex.svg", "/rag.svg", "/re.svg", "/ts.svg", "/tail.svg"],
    link: "https://chat-book-18.netlify.app", // Replace with your exact ChatBook live URL if different
  },
  {
    id: 2,
    title: "Habit Pulse — Gamified Habit & AI Insights PWA",
    des: "Real-time habit-tracking PWA with WebSocket sync, AI weekly/monthly reports, OCC concurrency, 12-stage evolving pets, and Razorpay integration.",
    img: "/p2.png",
    iconLists: ["/convex.svg", "/re.svg", "/ts.svg", "/tail.svg"],
    link: "https://habit-pulse-d18.netlify.app",
  }
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Senior Software Engineer",
    organization: "Nighthack Labs • Bengaluru, India",
    period: "Oct 2023 – June 2026",
    skills:
      "NestJS, Node.js, Java Spring Boot, React, TypeScript, PostgreSQL, MySQL, Prisma, Docker, AWS, Redis, GraphQL, Strapi, Sentry",
    projects: [
      {
        name: "1. Property Valuation Firm",
        highlights: [
          "Engineered RAG Pipeline Integration for document-based chat ('Talk with Document'), connecting multi-model LLMs with property valuation documents for context-aware Q&A.",
          "Implemented Prompt Engineering and AI-assisted OCR workflows to extract structured insights from uploaded property documents, contributing to an ~80% reduction in report processing time.",
          "Engineered core valuation workflows, dashboards, reports, and owned Prisma schema evolution and migrations.",
          "Applied corporate valuation, org-type segregation, corporate case creation, and template lifecycle management via AWS S3.",
          "Built automated report generation flows including DOCX template extraction, image extraction, and Word/PDF exports alongside financial-year MIS/Excel analytics.",
          "Strengthened RBAC, tenant isolation, client-wise filtering, and stabilised the platform with Sentry integration and resilient React stepper workflows.",
        ],
      },
      {
        name: "2. Appizap — No-code / Low-code App Builder",
        highlights: [
          "Implemented reusable design controls, responsive layout engines, and advanced table components across low-code builder widgets.",
          "Engineered custom interactive widgets including File Upload, Task Manager, and PDF Viewer modules.",
          "Hardened workspace management features including server-side search, pagination, and naming/duplication safeguards.",
          "Resolved critical editor runtime defects involving cursor positioning, custom scrollbars, and mobile text rendering.",
          "Optimised frontend-backend state synchronization across React, TypeScript, Java Spring Boot, and PostgreSQL/Prisma.",
        ],
      },
      {
        name: "3. Abby AI — Gamified Business Growth App",
        highlights: [
          "Led a 5-member backend engineering team, enabling clients to achieve a 2–3x increase in revenue and user connections.",
          "Designed normalized MySQL database schemas and relations across all core collections for seamless developer experience.",
          "Developed Strapi GraphQL and REST APIs for learning flows, missions, reward wallets, and gamification mechanics.",
          "Built progression tracking, cron-scheduled resets, queue/worker-based reward distribution, and Firebase FCM push notifications with dynamic triggers.",
          "Established branch-based VPS CI/CD workflows, optimised Docker infrastructure, and integrated multi-model AI chatbots, AI quizzes, and video chat.",
        ],
      },
    ],
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Associate Product Engineer",
    organization: "CredAble • Noida, India",
    period: "Feb 2022 – Sept 2023",
    skills:
      "Java, Spring Boot, Spring Security, Hibernate, Spring Data JPA, MySQL, Angular, TypeScript, REST APIs",
    projects: [
      {
        name: "FundX — Loan Management System for MSMEs",
        highlights: [
          "Contributed to the MSME Loan Management System supporting Invoice Discounting and Overdraft workflows.",
          "Maintained backend Java/Spring Boot services for loan lifecycle operations and business validation rules.",
          "Engineered end-to-end features by developing Spring Boot REST APIs secured with Spring Security and implementing responsive Angular screens and UI components.",
          "Restructured commercial percentage recalculation flows, formulated field-level compliance audit trails, and optimised MySQL models for API performance.",
        ],
      },
    ],
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/Dharmesh-18",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://linkedin.com/in/dharmesh",
  },
  {
    id: 3,
    img: "/phone-1.png",
    link: "tel:+919140293955",
  },
];