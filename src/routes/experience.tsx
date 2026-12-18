import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  Github,
  GraduationCap,
  Laptop,
  Rocket,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { Reveal, internCertificate } from "@/components/portfolio";
import { experienceInfo, person } from "@/lib/portfolio";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Jagadeesh Yadav" },
      {
        name: "description",
        content:
          "Explore Jagadeesh Yadav's engineering journey from internships to full-time software, mobile, and AI engineering.",
      },
      { property: "og:title", content: "Experience — Jagadeesh Yadav" },
      {
        property: "og:description",
        content:
          "From intensive mobile engineering internships to production applications across healthcare, HR tech, and AI systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});

const journeyStats = [
  { icon: Briefcase, value: "1+", label: "Years Journey" },
  { icon: Code2, value: "10+", label: "Major Projects" },
  { icon: Trophy, value: "03+", label: "AI & Voice Systems" },
] as const;

interface TimelineRole {
  readonly id: string;
  readonly badge: string;
  readonly role: string;
  readonly company: string;
  readonly companyUrl?: string;
  readonly location: string;
  readonly period: string;
  readonly icon: typeof GraduationCap;
  readonly summary: string;
  readonly contributions: readonly string[];
  readonly technologies: readonly string[];
  readonly certificateUrl?: string;
  readonly certificateDownload?: string;
}

const timelineRoles: readonly TimelineRole[] = [
  {
    id: "outrix-internship",
    badge: "Internship",
    role: "Data Analyst Intern",
    company: "OutriX Technologies",
    location: "Remote",
    period: "01 September 2025 – 01 November 2025 (2 Months)",
    icon: BarChart3,
    summary:
      "Completed a 2-month internship focused on Data Analytics, business intelligence, data visualization, and extracting meaningful insights from real-world datasets.",
    contributions: [
      "Developed an interactive Coffee Shop Sales Dashboard using Excel, tracking revenue, orders, profit, product performance, and monthly sales trends.",
      "Created an HR Analytics Dashboard using Power BI and Excel to analyze salary expenditure, employee demographics, workforce distribution, and performance insights.",
      "Performed Exploratory Data Analysis (EDA) using Python, Pandas, Matplotlib, and Seaborn to identify sales trends, customer preferences, payment patterns, and satisfaction levels.",
      "Cleaned and prepared raw datasets by handling missing values, removing duplicates, correcting invalid prices, and engineering meaningful features.",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI", "Microsoft Excel"],
    certificateUrl: "/1762250264666.pdf",
    certificateDownload: "OutriX_Technologies_Internship_Certificate.pdf",
  },
  {
    id: "internship",
    badge: "Internship",
    role: experienceInfo.internshipRole,
    company: experienceInfo.company,
    companyUrl: experienceInfo.companyUrl,
    location: experienceInfo.location,
    period: experienceInfo.internshipPeriod,
    icon: GraduationCap,
    summary:
      "Worked as an IT Intern, focusing on developing AI-powered voice agents for sales automation. Designed and built an intelligent outbound voice agent capable of making automated calls to potential leads, engaging in natural conversations, and assisting sales workflows using LLMs and real-time speech technologies.",
    contributions: [
      "Developed an AI-powered outbound voice agent that automatically calls potential leads and interacts with them through natural, conversational speech.",
      "Integrated Google Gemini LLM to generate intelligent, context-aware responses and manage dynamic conversations.",
      "Implemented Retrieval-Augmented Generation (RAG) to provide relevant contextual information during voice interactions.",
      "Integrated Deepgram for Speech-to-Text (STT) and ElevenLabs for Text-to-Speech (TTS), enabling real-time voice communication.",
      "Built backend APIs and voice agent services using Python and FastAPI, with TypeScript for application integration.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Google Gemini (LLM)",
      "RAG",
      "Deepgram (STT)",
      "ElevenLabs (TTS)",
    ],
    certificateUrl: internCertificate,
    certificateDownload: "INTERNSHIP_CERTIFICATE.pdf",
  },
  {
    id: "company",
    badge: "Full-time",
    role: experienceInfo.role,
    company: experienceInfo.company,
    companyUrl: experienceInfo.companyUrl,
    location: experienceInfo.location,
    period: experienceInfo.period,
    icon: Building2,
    summary:
      "Progressed into a full-time engineering role shipping production mobile, backend, and real-time applications including Vorqard and Mobile Apps.",
    contributions: [
      "Designed and developed a comprehensive AI-powered healthcare SaaS platform connecting hospitals, clinics, pharmacies, laboratories, doctors, and patients.",
      "Built scalable backend services and REST APIs using Python, FastAPI, PostgreSQL, SQLAlchemy, and Alembic.",
      "Developed cross-platform Patient and Doctor mobile applications using React Native and Expo.",
      "Integrated Generative AI capabilities using Google Gemini, Groq, and Llama for AI-powered healthcare assistance and medical report analysis.",
      "Worked on Agentic AI, conversational Chat Agents, Voice AI architecture, multilingual speech processing, and reusable AI SDK development.",
      "Implemented multi-tenant architecture, JWT authentication, role-based access control, QR-based patient identity, appointments, laboratory, pharmacy, billing, and analytics workflows.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React Native",
      "Expo",
      "JavaScript",
      "Gemini",
      "Groq",
      "Llama",
      "LiveKit",
      "WebRTC",
      "Sarvam AI",
      "REST APIs",
      "Git",
      "GitHub",
    ],
  },
];

const growthSteps = [
  {
    step: "1",
    icon: Code2,
    tone: "amber",
    title: "Python & Core Foundations",
    description: "Started with Python programming, backend logic, and problem-solving.",
  },
  {
    step: "2",
    icon: Cpu,
    tone: "sky",
    title: "Full Stack & Mobile",
    description: "Expanded into FastAPI, React, Next.js, React Native, and scalable APIs.",
  },
  {
    step: "3",
    icon: Brain,
    tone: "violet",
    title: "Artificial Intelligence",
    description: "Explored LLMs, RAG architectures, Agentic AI, and real-time Voice AI.",
  },
  {
    step: "4",
    icon: Rocket,
    tone: "blue",
    title: "Building Real-World Products",
    description: "Combining AI, Python, and mobile engineering to ship impactful systems.",
  },
] as const;

function Experience() {
  return (
    <div className="exp-page">
      <section className="exp-hero">
        <div className="exp-hero-glow" aria-hidden="true" />
        <div className="exp-hero-dots" aria-hidden="true" />

        <div className="wrap exp-hero-inner">
          <div className="exp-hero-copy">
            <Reveal>
              <div className="exp-role-pill">
                <Rocket size={13} strokeWidth={2.1} aria-hidden="true" />
                <span>MY JOURNEY</span>
              </div>

              <h1 className="exp-hero-title">
                Experience &amp;
                <br />
                Professional <span>Growth.</span>
              </h1>

              <p className="exp-hero-subtitle">
                Every internship, production release, and engineering challenge has shaped my growth across AI
                systems, Python backends, and mobile applications.
              </p>

              <div className="exp-hero-stats">
                {journeyStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="exp-hero-stat">
                      <span className="exp-hero-stat-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <div>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="exp-hero-visual" aria-hidden="true">
            <div className="exp-laptop-glow" />
            <div className="exp-laptop-card">
              <div className="exp-laptop-screen">
                <Sparkles size={34} strokeWidth={1.6} />
                <span>AI · PYTHON · MOBILE</span>
              </div>
              <div className="exp-laptop-base" />
            </div>

            <div className="exp-chip exp-chip-1">
              <span className="chip-badge chip-amber">
                <Code2 size={14} />
              </span>
              <span>Python</span>
            </div>
            <div className="exp-chip exp-chip-2">
              <span className="chip-badge chip-violet">
                <Brain size={14} />
              </span>
              <span>AI &amp; ML</span>
            </div>
            <div className="exp-chip exp-chip-3">
              <span className="chip-badge chip-teal">
                <Zap size={14} />
              </span>
              <span>FastAPI</span>
            </div>
            <div className="exp-chip exp-chip-4">
              <span className="chip-badge chip-sky">
                <Laptop size={14} />
              </span>
              <span>React Native</span>
            </div>
          </div>
        </div>
      </section>

      <section className="exp-section wrap">
        <Reveal className="exp-section-head">
          <span className="exp-kicker">WORK EXPERIENCE</span>
          <h2>Professional Experience</h2>
          <p>My progression from intensive internships to full-time company engineering.</p>
        </Reveal>

        <div className="exp-timeline">
          {timelineRoles.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={i * 90} className="exp-timeline-row">
                <div className="exp-timeline-rail" aria-hidden="true">
                  <span className="exp-timeline-node" />
                </div>

                <article className="exp-role-card">
                  <div className="exp-role-left">
                    <div className="exp-role-header">
                      <span className="exp-company-badge" aria-hidden="true">
                        <Icon size={26} strokeWidth={1.7} />
                      </span>
                      <div>
                        <div className="exp-role-title-row">
                          <h3>{item.role}</h3>
                          <BadgeCheck size={17} className="exp-verified" aria-hidden="true" />
                        </div>
                        {item.companyUrl ? (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="exp-company-link"
                          >
                            {item.company} · {item.location}
                          </a>
                        ) : (
                          <span className="exp-company-link">
                            {item.company} · {item.location}
                          </span>
                        )}
                        <div className="exp-role-meta">
                          <span>
                            <Calendar size={13} aria-hidden="true" />
                            {item.period}
                          </span>
                          <span>
                            {item.badge === "Internship" ? (
                              <GraduationCap size={13} aria-hidden="true" />
                            ) : (
                              <Briefcase size={13} aria-hidden="true" />
                            )}
                            {item.badge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="exp-role-tech">
                      <span className="exp-tech-label">Technologies:</span>
                      <div className="exp-tech-pills">
                        {item.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>

                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        download={item.certificateDownload}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-cert-btn"
                      >
                        <Download size={14} />
                        <span>Download Internship Certificate</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>

                  <div className="exp-role-right">
                    <p className="exp-role-summary">{item.summary}</p>
                    <h4>Key Contributions:</h4>
                    <ul className="exp-contrib-list">
                      {item.contributions.map((point) => (
                        <li key={point}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="exp-section exp-mid-band wrap">
        <Reveal className="exp-mid-col">
          <span className="exp-kicker">INTERNSHIPS &amp; CONTRIBUTIONS</span>
          <h2>More Ways I&apos;ve Contributed</h2>
          <div className="exp-contrib-cards">
            <a
              href={internCertificate}
              target="_blank"
              rel="noopener noreferrer"
              className="exp-light-card"
            >
              <span className="exp-light-icon" aria-hidden="true">
                <GraduationCap size={24} strokeWidth={1.8} />
              </span>
              <h3>6-Month Internship</h3>
              <p>Built production mobile applications at {experienceInfo.company}.</p>
            </a>

            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="exp-light-card"
            >
              <span className="exp-light-icon" aria-hidden="true">
                <Github size={24} strokeWidth={1.8} />
              </span>
              <h3>Open Source &amp; GitHub</h3>
              <p>Exploring Python, FastAPI, AI agents, and mobile tooling on GitHub.</p>
            </a>

            <Link to="/projects" className="exp-light-card">
              <span className="exp-light-icon" aria-hidden="true">
                <Code2 size={24} strokeWidth={1.8} />
              </span>
              <h3>Independent Products</h3>
              <p>Architected VORQARD, ArogyaMitra AI SDK, and real-time systems.</p>
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="exp-section wrap">
        <div className="exp-growth-card">
          <Reveal className="exp-growth-intro">
            <span className="exp-kicker">TECHNICAL GROWTH JOURNEY</span>
            <h2>A Journey of Continuous Learning</h2>
            <p>
              From writing my first Python script to building intelligent AI agents and production applications — always
              learning, always growing.
            </p>
            <Link to="/projects" className="exp-growth-btn">
              <span>Explore My Projects</span>
              <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="exp-growth-steps">
            {growthSteps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.step} delay={i * 75} className="exp-step-item">
                  <span className="exp-step-num">{s.step}</span>
                  <div className="exp-step-box">
                    <span className={`exp-step-icon tone-${s.tone}`} aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="exp-section exp-footer-banner wrap">
        <Reveal className="exp-cta-banner">
          <div className="exp-cta-left">
            <span className="exp-cta-trophy" aria-hidden="true">
              <Trophy size={26} strokeWidth={1.8} />
            </span>
            <div>
              <h3>Always Evolving. Always Building.</h3>
              <p>On a mission to create intelligent, scalable and user-centric solutions.</p>
            </div>
          </div>
          <a href={`mailto:${person.email}`} className="home-cta-primary">
            <span>Let&apos;s Connect</span>
            <ArrowRight size={16} strokeWidth={2.2} />
          </a>
        </Reveal>
      </section>
    </div>
  );
}
