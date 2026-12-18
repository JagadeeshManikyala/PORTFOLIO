export const person = {
  name: "JAGADEESH YADAV",
  email: "manikyalajagadeesh@gmail.com",
  phone: "+91-7659955053",
  github: "https://github.com/JagadeeshManikyala",
  linkedin: "https://www.linkedin.com/in/manikyalajagadeesh",
  portfolio: "https://nityaranjannayak-portfolio.netlify.app",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "My Work", href: "/my-work" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const;

export interface WorkItem {
  readonly number: string;
  readonly name: string;
  readonly subtitle?: string;
  readonly category: string;
  readonly period: string;
  readonly company?: string;
  readonly companyUrl?: string;
  readonly playstoreUrl?: string;
  readonly description: string;
  readonly metrics?: readonly { readonly label: string; readonly value: string }[];
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly symbol: string;
  readonly tone: "blue" | "ink" | "pale";
  readonly type: "experience" | "project";
}

export const work: readonly WorkItem[] = [
  {
    number: "01",
    name: "VORQARD",
    subtitle: "Unified Multi-Tenant Healthcare Operating System & AI Voice SDK",
    category: "Healthcare SaaS · Full-Stack · Mobile · Agentic AI",
    period: "End-to-End Product Engineering",
    description:
      "A comprehensive multi-tenant healthcare technology ecosystem digitally connecting hospitals, independent clinics, pharmacies, diagnostic laboratories, doctors, and patients across 6 applications, 10+ user roles, and a standalone AI Voice SDK—combining QR-first patient identity, digital health records, and multilingual conversational AI.",
    metrics: [
      { label: "Applications", value: "6" },
      { label: "User Roles", value: "10+" },
      { label: "Database Models", value: "36" },
      { label: "API Router Modules", value: "55+" },
      { label: "Standalone AI SDK", value: "1" },
      { label: "Product Domains", value: "6" },
    ],
    highlights: [
      "Hospital Management System: Engineered a complete hospital OS covering revenue/operational analytics, doctor scheduling, bed occupancy & admissions, RBAC with audit logs, SaaS subscriptions, clinical consultation & nurse ward/vitals tracking, medication administration, UHID registration & queues, and hospital pharmacy & lab workflows.",
      "Independent Business SaaS Portals: Built standalone portals for Independent Pharmacies (POS, GST-compliant retail & wholesale billing, retailer ledgers, supplier POs, returns, AI-assisted invoice PDF extraction), Independent Labs (test catalogs, sample collection, result entry, customizable PDF report templates), and Independent Clinics (services, slot scheduling, campaigns, percentage coupons, payment gateway config).",
      "VORQARD Patient App (React Native): Developed a unified mobile experience with Master QR-based patient identity, digital medical records & lab reports, provider discovery (doctors, hospitals, clinics, pharmacies, labs), appointment booking, AI-assisted prescription scanning, health reminders, family access, emergency SOS with live location sharing, and an integrated AI health assistant.",
      "VORQARD Doctor App (React Native): Built dual workflows for Hospital and Independent Doctors featuring clinical consultation dashboards, SOAP documentation, patient QR lookup & medical history, vitals, prescriptions, lab orders & attachments, availability management, ABDM verification, wallet & payout workflows, and doctor analytics.",
      "ArogyaMitra AI SDK: Designed and built a standalone, embeddable React Native AI SDK supporting conversational healthcare assistance, vision-based medical report & document understanding, RAG knowledge retrieval, AI-guided doctor/lab discovery, conversational booking, and real-time multilingual voice AI via LiveKit, Sarvam AI STT/TTS, Silero VAD, and guardrail-protected tool execution.",
      "Platform Administration & Growth Ecosystem: Delivered the SuperAdmin Console (tenant onboarding, service packages, coupons, payouts, audits), a Next.js SEO-enabled Healthcare Discovery Portal, a 4-step Doctor Registration Application, and core auth, role, onboarding, analytics, security, support, and subscription services.",
      "Multi-Tenant Data Isolation & Architecture: Enforced strict tenant boundaries via JWT organization identification, tenant-aware middleware, organization-scoped PostgreSQL queries with SQLAlchemy & Alembic, tenant-specific UHID uniqueness, and Swagger/OpenAPI-documented FastAPI routers.",
      "End-to-End Ownership: Independently worked across the full engineering lifecycle—product architecture, database design, FastAPI backend, React/Next.js web apps, React Native mobile apps, AI & voice agents, standalone SDK implementation, testing, and Docker deployment preparation.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React",
      "Next.js",
      "TypeScript",
      "React Native",
      "JWT / RBAC",
      "Gemini",
      "Groq",
      "Agentic AI",
      "RAG & Vision AI",
      "LiveKit",
      "Sarvam AI",
      "Silero VAD",
      "Recharts",
      "Docker",
      "Swagger / OpenAPI",
    ],
    symbol: "◈",
    tone: "blue",
    type: "project",
  },
  {
    number: "02",
    name: "Well Wisher",
    category: "Healthcare Caretaker Booking Platform",
    period: "May 2026 — Present",
    company: "Abhivorn Technologies Pvt Ltd",
    companyUrl: "https://www.abhivorn.com/",
    playstoreUrl: "https://play.google.com/store/apps/details?id=com.wellwisher.userapp",
    description:
      "A complete healthcare ecosystem featuring connected User and Caretaker mobile applications for on-demand care booking, live GPS tracking, real-time chat, automated emergency alerts, and integrated payments.",
    highlights: [
      "Developed User and Caretaker mobile applications with OTP authentication, booking management, KYC, real-time chat, and responsive UI using React Native and TypeScript.",
      "Implemented real-time GPS tracking with Google Maps, WebSocket, background location services, and live caretaker tracking for seamless booking updates.",
      "Integrated Razorpay payment gateway, wallet management, transaction history, REST APIs, JWT authentication, and secure session handling using Axios.",
      "Built production-ready Android applications using Expo EAS Build with push notifications, complaint management, patient profiles, booking lifecycle, and location-based services.",
      "Architected offline-first local data caching with Redux Persist and AsyncStorage to enable seamless offline access to patient history, booking logs, and profile records.",
      "Engineered automated deep-linking and Firebase Cloud Messaging (FCM) to handle immediate emergency alerts, booking status transitions, and appointment reminders.",
    ],
    stack: [
      "React Native",
      "Expo SDK 54",
      "TypeScript",
      "Redux Toolkit",
      "WebSocket",
      "Google Maps API",
      "Razorpay",
      "Axios",
      "Firebase Cloud Messaging (FCM)",
      "Redux Persist",
      "AsyncStorage",
      "Expo EAS Build",
    ],
    symbol: "✳",
    tone: "ink",
    type: "experience",
  },
  {
    number: "03",
    name: "Limovi",
    category: "Augmont & Digital Gold Platform",
    period: "May 2026 — Present",
    company: "Abhivorn Technologies Pvt Ltd",
    companyUrl: "https://www.abhivorn.com/",
    description:
      "A cross-platform digital gold investment and jewelry commerce application featuring real-time gold buying/selling, automated gold SIP plans, digital loan workflows, and fine-grained administrative controls.",
    highlights: [
      "Developed cross-platform mobile application using React Native and Expo, featuring real-time OTP authentication, digital gold buying/selling, automated SIP plans, and digital loan application workflows.",
      "Built interactive jewelry catalog with appointment booking, digital goods purchasing, responsive UI flows, and asset portfolio tracking.",
      "Implemented dynamic premium strategy engine locking and unlocking functional modules, services, and feature tiers based on active user subscription plans.",
      "Integrated Cashfree payment gateway SDK for multi-mode checkouts, secure transaction handling, instant payment verification, and wallet management.",
      "Configured EAS Build pipelines to generate standalone Android APKs and iOS builds for internal testing and production store releases.",
      "Contributed to Python Django admin panel, implementing Role-Based Access Control (RBAC) across 5 distinct administrative roles to manage transactions, users, and modules.",
    ],
    stack: [
      "React Native",
      "Expo SDK",
      "TypeScript",
      "Cashfree Gateway SDK",
      "Python (Django)",
      "REST APIs",
      "Redux Toolkit",
      "Expo EAS Build",
      "Role-Based Access Control (RBAC)",
    ],
    symbol: "◆",
    tone: "pale",
    type: "experience",
  },
  {
    number: "04",
    name: "Hospital Management System (HMS)",
    category: "Healthcare · Enterprise Full-Stack Platform",
    period: "Independent Full-Stack Project",
    company: "Full-Stack Java Enterprise System",
    description:
      "A full-stack AI-powered Hospital Management System enabling patients, doctors, and administrators to orchestrate appointment scheduling, digital prescriptions, ward allocations, and clinical operations via a secured role-based platform.",
    highlights: [
      "Developed a full-stack AI-powered Hospital Management System enabling patients, doctors, and administrators to manage appointments, prescriptions, and hospital operations through a unified role-based platform.",
      "Designed and implemented role-based access control (RBAC) with Spring Security and JWT authentication for Patient, Doctor, and Admin modules, ensuring protected access to sensitive electronic health records (EHR).",
      "Built core healthcare workflows including appointment scheduling, digital prescription generation, real-time doctor availability calendars, and inpatient ward/bed allocation trackers.",
      "Integrated an AI-assisted preliminary symptom analysis engine to categorize urgency, recommend appropriate medical departments, and streamline patient triage.",
      "Architected robust relational schemas with Oracle DB and Spring Data JPA, leveraging indexing, connection pooling, and optimized JPQL queries to handle high-volume appointment lookups and patient records.",
      "Implemented transactional billing, invoicing, and pharmacy inventory management modules with strict consistency checks (@Transactional) to prevent stock discrepancies and billing race conditions.",
      "Engineered secure RESTful APIs with automated input validation, centralized exception handling, and Swagger/OpenAPI documentation for seamless integration.",
    ],
    stack: [
      "Java",
      "Spring Boot (MVC)",
      "Spring Data JPA",
      "Spring Security",
      "JWT Authentication",
      "Oracle DB",
      "Hibernate",
      "REST APIs",
      "Swagger / OpenAPI",
      "AI Symptom Engine",
      "Connection Pooling",
    ],
    symbol: "+",
    tone: "blue",
    type: "project",
  },
  {
    number: "05",
    name: "EchoMate",
    category: "Real-Time Voice Connect & Monetization Platform",
    period: "Full-Stack & Mobile System",
    company: "Real-Time Audio Application",
    description:
      "A scalable, cross-platform audio calling application connecting anonymous users through low-latency peer-to-peer WebRTC voice streaming, WebSocket signaling, Redis-powered matchmaking, and dual-sided wallet monetization.",
    highlights: [
      "Developed a cross-platform real-time audio calling application connecting anonymous users through peer-to-peer WebRTC voice streaming and WebSocket signaling for SDP exchange and ICE candidate negotiation.",
      "Configured STUN/TURN server relays to ensure reliable NAT traversal, low call drops, and high-quality bidirectional audio over restricted networks.",
      "Implemented a dual-sided monetization model featuring duration-based wallet deductions for male callers and real-time earnings accumulation and payout workflows for verified female hosts.",
      "Integrated Razorpay payment gateway to support multi-tier subscription memberships, minute-based recharge packs, and secure wallet top-ups.",
      "Engineered low-latency matchmaking logic using Redis pub/sub and WebSockets to pair available users instantly based on preferences, language, and online status.",
      "Built secure host onboarding flows including document/ID verification, automated KYC checks, profile moderation, and payout threshold management.",
      "Developed an administrative management dashboard to monitor active calls, review ID verifications, enforce user safety reports, and manage financial ledgers.",
    ],
    stack: [
      "React Native (Expo)",
      "WebRTC (react-native-webrtc)",
      "WebSockets",
      "Node.js",
      "Redis Pub/Sub",
      "Razorpay Gateway",
      "STUN / TURN Relays",
      "Redux Toolkit",
      "TypeScript",
    ],
    symbol: "◎",
    tone: "ink",
    type: "project",
  },
];

export const experienceProjects = work.filter((item) => item.type === "experience");
export const standaloneProjects = work.filter((item) => item.type === "project");

export const experienceInfo = {
  company: "Abhivorn Technologies Pvt Ltd",
  companyUrl: "https://www.abhivorn.com/",
  role: "Software Engineer",
  period: "May 2026 — Present",
  internshipPeriod: "Jan 2026 — April 2026 (4 Months)",
  internshipRole: "IT-Intern",
  location: "Hyderabad, Telangana",
  certificateUrl: "",
};

export const skills = [
  {
    number: "01",
    title: "Programming Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    number: "02",
    title: "Backend & Microservices",
    items: [
      "Spring Core",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Microservices Architecture",
      "Hibernate",
      "REST APIs",
      "Python (Django)",
      "Servlet",
      "JSP",
      "Java 8 Features (Streams, Lambdas)",
      "OOP",
      "Data Structures & Algorithms (DSA)",
    ],
  },
  {
    number: "03",
    title: "Frontend & Mobile",
    items: [
      "React Native",
      "Expo SDK 54",
      "TypeScript",
      "React Navigation",
      "Redux Toolkit",
      "React Native Reanimated",
      "Expo EAS Build",
      "React.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    number: "04",
    title: "Real-Time, Media & APIs",
    items: [
      "WebRTC (react-native-webrtc)",
      "WebSocket",
      "Google Maps API",
      "Razorpay Gateway",
      "Cashfree SDK",
      "Expo Notifications (FCM)",
      "Expo Location & Geofencing",
      "Expo LocalAuthentication (Biometrics)",
      "Expo FileSystem",
      "Redis Pub/Sub",
      "Axios",
    ],
  },
  {
    number: "05",
    title: "Databases & Tools",
    items: [
      "SQL (Oracle)",
      "MySQL",
      "SQLite / AsyncStorage",
      "Eclipse IDE",
      "Visual Studio Code",
      "GitHub",
      "JUnit",
      "Maven",
      "SQL*Plus",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
] as const;

export const education = [
  {
    year: "2021 — 2024",
    school: "Fakir Mohan University",
    place: "Balasore",
    qualification: "Bachelor of Computer Applications (BCA)",
    result: "CGPA: 8.4",
  },
  {
    year: "2019 — 2021",
    school: "Salandi Residential Higher Secondary School",
    place: "",
    qualification: "Higher Secondary · 12th",
    result: "67%",
  },
  {
    year: "2018 — 2019",
    school: "Samantaraypur Nodal High School",
    place: "",
    qualification: "Secondary · 10th",
    result: "62%",
  },
] as const;

export const keyStrengths = [
  {
    title: "Information Technology Intern",
    detail: "Completed a 6-month intensive internship at Abhivorn Technology Pvt Ltd.",
    badge: "Abhivorn Technologies",
    certificateUrl: "/NITYARANJAN_NAYAK_INTERN_CERTIFICATE.pdf",
  },
  {
    title: "Full Stack Java Developer Certification",
    detail: "Certified from Naresh IT, Ameerpet, Hyderabad.",
    badge: "Naresh IT",
  },
  {
    title: "Strong Research Skills",
    detail: "Quick at finding, evaluating, and implementing new technologies and solutions.",
    badge: "Research & Design",
  },
  {
    title: "Adaptability & Delivery",
    detail: "Fast learner, readily adjusting to diverse technical stacks, tools, and project workflows.",
    badge: "Execution",
  },
] as const;
