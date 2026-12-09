export interface ResumeChunk {
  id: string;
  section: string;
  content: string;
}

export const RESUME_CHUNKS: ResumeChunk[] = [
  {
    id: "profile-summary",
    section: "Profile & Contact",
    content: `Candidate Name: Dharmesh Tiwari.
Role: Senior Full-Stack & AI Backend Engineer (SDE-2) with 4+ years of production experience (Feb 2022 – June 2026).
Contact: Phone +91 9140293955 | Email: dharmeshtiwari1280@gmail.com | LinkedIn: linkedin.com/in/dharmesh | GitHub: github.com/Dharmesh-18.
Education: Bachelor of Computer Science & Engineering (8.2 CGPA) from Hindustan College of Science & Technology, Mathura, India (Aug 2018 – May 2022).`,
  },
  {
    id: "technical-skills",
    section: "Technical Skills",
    content: `Technical Skills of Dharmesh Tiwari:
- Backend: Java, Spring Boot, JPA, Microservices, Node.js, NestJS, REST APIs, GraphQL, JWT Auth, Prisma ORM, Convex, Strapi.
- AI & GenAI: LLMs, RAG (Retrieval-Augmented Generation), RAG Pipeline Integration, Prompt Engineering, Vector Search, Document Chunking, LangChain, LangGraph, Tool Calling, Claude, Gemini, Cohere.
- Frontend: React, Vite, PWA (Progressive Web Apps), Angular, TypeScript, JavaScript, HTML/CSS.
- Cloud & DevOps: AWS (S3, RDS, EC2, App Runner), CI/CD, Docker, VPS Deployments, Firebase FCM, Sentry.
- Tools & Databases: PostgreSQL, MySQL, MongoDB, Redis, Kafka, Git, GitHub, Prisma Migrations, OneSignal, DOCX/PDF/Excel Generation.`,
  },
  {
    id: "nighthack-property-valuation",
    section: "Nighthack Labs • Property Valuation",
    content: `Experience at Nighthack Labs as Senior Software Engineer (Oct 2023 – June 2026, Bengaluru, India) — Project 1: Property Valuation Firm.
Tech Stack: NestJS, Docker, PostgreSQL, Prisma, React, AWS, Redis, Sentry.
Key Contributions:
- Engineered RAG Pipeline Integration for document-based chat ("Talk with Document"), connecting multi-model LLMs with property valuation documents for context-aware Q&A.
- Implemented Prompt Engineering and AI-assisted OCR workflows to extract structured insights from uploaded property documents, reducing report processing time by ~80%.
- Engineered core valuation workflows, dashboards, reports, and owned Prisma schema evolution and migrations.
- Implemented corporate valuation, org-type segregation, corporate case creation, and template lifecycle management via AWS S3.
- Built automated report generation flows including DOCX template extraction, image extraction, Word/PDF exports, and financial-year MIS/Excel analytics.
- Strengthened RBAC, tenant isolation, client-wise filtering, and built resilient React frontend stepper workflows.`,
  },
  {
    id: "nighthack-appizap",
    section: "Nighthack Labs • Appizap",
    content: `Experience at Nighthack Labs as Senior Software Engineer (Oct 2023 – June 2026) — Project 2: Appizap (No-code / Low-code App Builder).
Tech Stack: React, TypeScript, Java Spring Boot, PostgreSQL, Prisma.
Key Contributions:
- Implemented reusable design controls, responsive layout engines, and advanced table components across low-code builder widgets.
- Created custom interactive widgets including File Upload, Task Manager, and PDF Viewer modules.
- Hardened workspace management features including search, pagination, and naming/duplication safeguards.
- Resolved critical editor runtime defects regarding cursor positioning, custom scrollbars, and mobile text rendering.`,
  },
  {
    id: "nighthack-abby-ai-leadership",
    section: "Nighthack Labs • Abby AI (Tech Lead)",
    content: `Experience at Nighthack Labs as Senior Software Engineer (Oct 2023 – June 2026) — Project 3: Abby AI (Gamified Business Growth App).
Leadership & Impact: Led a 5-member backend engineering team as Backend Tech Lead, enabling clients to achieve a 2–3x increase in revenue and user connections.
Tech Stack: Strapi, Node.js, GraphQL, MySQL, Docker, Firebase FCM, AWS RDS, GitHub CI/CD, VPS Management.
Key Contributions:
- Architected normalized MySQL database schemas and relations across all collections for seamless developer experience.
- Developed Strapi content-types, GraphQL, and REST APIs for learning flows, missions, reward wallets, and gamification mechanics.
- Built progression tracking, cron-scheduled resets, queue/worker-based reward distribution, and Firebase FCM push notifications with device token support and dynamic triggers.
- Established branch-based VPS CI/CD workflows, optimized Docker infrastructure, and integrated multi-model AI chatbots, AI-based quizzes, and video chat.`,
  },
  {
    id: "credable-fundx",
    section: "CredAble • FundX",
    content: `Experience at CredAble as Associate Product Engineer (Feb 2022 – Sept 2023, Noida, India) — Project: FundX (Loan Management System for MSMEs).
Tech Stack: Java, Spring Boot, Spring Security, MySQL, Angular, REST APIs.
Key Contributions:
- Contributed to an enterprise MSME Loan Management System supporting Invoice Discounting and Overdraft workflows.
- Maintained backend Java/Spring Boot services for loan lifecycle operations and business validation rules.
- Engineered end-to-end features with Spring Boot REST APIs secured via Spring Security and responsive Angular UI components.
- Restructured commercial percentage recalculation flows for partially completed loan payments and built field-level compliance audit trails.
- Optimized MySQL data models to improve API response latency and enhanced Angular frontend validation workflows.`,
  },
  {
    id: "project-chatbook",
    section: "Personal Project • ChatBook",
    content: `Personal Project: ChatBook — AI-Powered Interactive Book & Persona Chat Platform.
Tech Stack: Convex, Vector Search, LLMs, RAG, React, TypeScript, Prompt Engineering.
Key Highlights:
- Built an end-to-end RAG pipeline inside a Progressive Web App (PWA) allowing users to chat with global books or upload personal documents across desktop and mobile devices.
- Implemented document chunking, embeddings, and Vector Search using Convex backend to retrieve accurate semantic context.
- Designed dynamic Prompt Engineering and Persona Configuration so the LLM responds in the tone and character of specific book personas.
- Implemented Role-Based Access Control (RBAC) separating Admin and User privileges for global book ingestion vs. personal document management.`,
  },
  {
    id: "project-habit-pulse",
    section: "Personal Project • Habit Pulse",
    content: `Personal Project: Habit Pulse — Gamified Habit-Tracking & AI Insights PWA.
Tech Stack: React, TypeScript, Convex, LLMs, Razorpay, Web Push, PWA.
Key Highlights:
- Architected a full-stack, real-time gamified habit-tracking PWA with WebSocket state sync and 0ms optimistic UI updates.
- Engineered AI-powered weekly and monthly report generation via scheduled background actions analyzing habit logs and streak patterns.
- Built a Convex backend featuring Optimistic Concurrency Control (OCC), sliding-window rate limiting, and compound indexing for atomic updates and idempotent reward distribution.
- Implemented timezone-aware reminder crons, Web Push notifications, Solo/Duo/Clan challenges, 12-stage evolving companion pets, an immutable coin ledger with Razorpay Checkout, and custom Neumorphic UI.`,
  },
];