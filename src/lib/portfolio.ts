export const person = {
  name: "Nityaranjan Nayak",
  email: "nityanayak7220@gmail.com",
  phone: "+91-9827975789",
  github: "https://github.com/nityanayak",
  linkedin: "https://www.linkedin.com/in/nityaranjan-nayak/",
  instagram: "https://www.instagram.com/nitya_nayak_02/",
  facebook: "https://www.facebook.com/nityaranjan.nayak.96",
  portfolio: "https://nityaranjannayak-portfolio.netlify.app",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
] as const;

export interface WorkItem {
  readonly number: string;
  readonly name: string;
  readonly category: string;
  readonly period: string;
  readonly company?: string;
  readonly companyUrl?: string;
  readonly playstoreUrl?: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly symbol: string;
  readonly tone: "blue" | "ink" | "pale";
  readonly type: "experience" | "project";
}

export const work: readonly WorkItem[] = [
  {
    number: "01",
    name: "VORN HR",
    category: "HR Management · Mobile Application",
    period: "October 2026 — Present",
    company: "Abhivorn Technologies Pvt Ltd",
    companyUrl: "https://www.abhivorn.com/",
    playstoreUrl: "https://play.google.com/store/apps/details?id=com.abhivorn.vornhr",
    description:
      "A production cross-platform HR Management mobile application built for modern enterprises, bringing attendance, leave management, payroll, dashboards, and role-based access together into a cohesive mobile experience.",
    highlights: [
      "Developed a cross-platform HR Management mobile application with modules for Attendance, Leave, Payroll, Dashboard, Employee Management, and Role-Based Access Control (RBAC).",
      "Implemented GPS attendance tracking, geofencing, background location services, and push notifications using Expo Location and Expo TaskManager.",
      "Engineered biometric authentication (Face ID / Fingerprint) via Expo LocalAuthentication to prevent buddy punching and validate genuine on-premise employee check-ins.",
      "Integrated REST APIs using Axios with JWT authentication, secure session handling, and real-time data synchronization.",
      "Built multi-level approval workflows for managers to review, accept, or reject leave requests, shift swaps, and expense reimbursements with instant push alerts.",
      "Implemented dynamic salary slip viewer and automated PDF generation/downloading using Expo FileSystem and Expo Sharing, allowing employees to access tax and pay breakdowns.",
      "Configured offline-first attendance logging using AsyncStorage/SQLite to queue check-in timestamps locally during poor connectivity and auto-sync once online.",
      "Built responsive UI using TypeScript, reusable components, dark/light themes, animations, and managed Android releases using Expo EAS Build.",
    ],
    stack: [
      "React Native",
      "Expo SDK 54",
      "TypeScript",
      "React Navigation",
      "Redux Toolkit",
      "Axios",
      "Expo FileSystem",
      "Expo Location",
      "Expo TaskManager",
      "Expo LocalAuthentication",
      "Expo EAS Build",
      "AsyncStorage",
      "SQLite",
    ],
    symbol: "↗",
    tone: "blue",
    type: "experience",
  },
  {
    number: "02",
    name: "Well Wisher",
    category: "Healthcare Caretaker Booking Platform",
    period: "October 2026 — Present",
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
    period: "October 2026 — Present",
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
  period: "October 2026 — Present",
  internshipPeriod: "13/04/2026 — 13/10/2026 (6 Months)",
  internshipRole: "React Native Developer Intern",
  location: "Hyderabad, Telangana",
  certificateUrl: "/NITYARANJAN_NAYAK_INTERN_CERTIFICATE.pdf",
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
