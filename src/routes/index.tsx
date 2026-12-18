import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Brain,
  Briefcase,
  Calendar,
  Check,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink as ExternalIcon,
  FolderCheck,
  Github,
  Handshake,
  Layers,
  Monitor,
  Rocket,
  Server,
  Sparkles,
  Zap,
} from "lucide-react";
import { heroPortrait, resume, Reveal, SocialLinks } from "@/components/portfolio";
import { person, work } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        name: "google-site-verification",
        content: "zUDMnuHm16_c6p7IDf0g2FLDXt1tc1CUfe6USV4qEeI",
      },
      { title: "Jagadeesh Yadav | AI Engineer & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Jagadeesh Yadav, an AI Engineer and Full Stack Python Developer building intelligent applications, scalable backend systems, and cross-platform mobile apps.",
      },
      {
        name: "keywords",
        content:
          "Jagadeesh Yadav, AI Engineer, Full-Stack Developer, Python, FastAPI, React Native, Agentic AI, Portfolio",
      },
      { property: "og:title", content: "Jagadeesh Yadav | AI Engineer & Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Portfolio of Jagadeesh Yadav, an AI Engineer and Full Stack Python Developer building intelligent applications and scalable systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Jagadeesh Yadav | AI Engineer & Full-Stack Developer" },
      {
        name: "twitter:description",
        content:
          "Portfolio of Jagadeesh Yadav, an AI Engineer and Full Stack Python Developer building intelligent applications and scalable systems.",
      },
    ],
  }),
  component: Home,
});

const heroStats = [
  { icon: Briefcase, value: "1+", label: "Industry Experience" },
  { icon: FolderCheck, value: "10+", label: "Projects Completed" },
  { icon: Calendar, value: "04+", label: "Years Learning & Building" },
  { icon: Bot, value: "03+", label: "Voice Agents & Chat Agents" },
] as const;

const capabilities = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Building intelligent applications using LLMs, Agentic AI, RAG, Voice AI, and Machine Learning.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing scalable multi-tenant APIs and backend systems with Python, FastAPI, and Django.",
  },
  {
    icon: Monitor,
    title: "Frontend & Mobile",
    description:
      "Creating responsive web and cross-platform mobile apps with React, Next.js, React Native, and TypeScript.",
  },
  {
    icon: Database,
    title: "Database & Architecture",
    description:
      "Designing efficient schemas and cloud-ready systems with PostgreSQL & SQLAlchemy.",
  },
] as const;

const featuredProjectPreviews = [
  {
    project: work[0],
    summary:
      "Unified multi-tenant healthcare OS & AI Voice SDK spanning 6 apps and 36 database models.",
    tags: ["Python", "FastAPI", "React Native"],
    variant: "dashboard" as const,
  },
  {
    project: work[1],
    summary:
      "Connected healthcare caretaker booking platform with real-time GPS tracking and live chat.",
    tags: ["React Native", "WebSocket", "TypeScript"],
    variant: "ai-dark" as const,
  },
  {
    project: work[3],
    summary:
      "AI-assisted hospital management system for appointments, prescriptions, and ward allocations.",
    tags: ["Java", "Spring Boot", "Oracle DB"],
    variant: "analytics" as const,
  },
] as const;

const arsenalGroups = [
  {
    title: "Languages",
    items: [
      { label: "Py", name: "Python", tone: "amber" },
      { label: "TS", name: "TypeScript", tone: "blue" },
      { label: "JS", name: "JavaScript", tone: "gold" },
      { label: "Jv", name: "Java", tone: "coral" },
      { label: "SQL", name: "SQL", tone: "indigo" },
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      { label: "AI", name: "Gemini", tone: "blue" },
      { label: "GQ", name: "Groq", tone: "coral" },
      { label: "RG", name: "RAG", tone: "teal" },
      { label: "LK", name: "LiveKit", tone: "indigo" },
      { label: "AG", name: "Agentic AI", tone: "violet" },
    ],
  },
  {
    title: "Frameworks & Tools",
    items: [
      { label: "FA", name: "FastAPI", tone: "teal" },
      { label: "RN", name: "React Native", tone: "sky" },
      { label: "NX", name: "Next.js", tone: "slate" },
      { label: "PG", name: "PostgreSQL", tone: "blue" },
      { label: "DK", name: "Docker", tone: "cyan" },
    ],
  },
] as const;

const exploringItems = [
  "Agentic AI & Voice Agents",
  "Advanced RAG Architectures",
  "AI SDKs & Workflow Automation",
] as const;

function ProjectPreviewArtwork({ variant }: { variant: "dashboard" | "ai-dark" | "analytics" }) {
  if (variant === "ai-dark") {
    return (
      <div className="fp-preview fp-preview-dark" aria-hidden="true">
        <div className="fp-preview-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="fp-preview-dark-body">
          <div className="fp-preview-lines">
            <div className="fp-line short" />
            <div className="fp-line" />
            <div className="fp-line med" />
            <div className="fp-pill-mini" />
          </div>
          <div className="fp-bot-orb">
            <Sparkles size={26} strokeWidth={1.7} />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "analytics") {
    return (
      <div className="fp-preview fp-preview-light" aria-hidden="true">
        <div className="fp-preview-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="fp-chart-bars">
          <span style={{ height: "42%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "54%" }} />
          <span style={{ height: "88%" }} />
          <span style={{ height: "62%" }} />
          <span style={{ height: "76%" }} />
          <span style={{ height: "94%" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="fp-preview fp-preview-light" aria-hidden="true">
      <div className="fp-preview-bar">
        <span />
        <span />
        <span />
      </div>
      <div className="fp-dash-grid">
        <div className="fp-dash-card">
          <span className="fp-dash-dot" />
          <div className="fp-line med" />
        </div>
        <div className="fp-dash-card">
          <div className="fp-ring" />
        </div>
        <div className="fp-dash-wide">
          <div className="fp-line" />
          <div className="fp-line short" />
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-glow" aria-hidden="true" />
        <div className="home-hero-dots" aria-hidden="true" />
        <div className="home-hero-streaks" aria-hidden="true" />

        <div className="wrap home-hero-inner">
          <div className="home-hero-copy">
            <Reveal>
              <div className="home-role-pill">
                <Rocket size={13} strokeWidth={2.1} aria-hidden="true" />
                <span>AI ENGINEER | FULL STACK PYTHON DEVELOPER</span>
              </div>

              <h1 className="home-hero-title">
                Turning Ideas Into{" "}
                <span className="home-hero-highlight">
                  Intelligent
                  <svg className="home-hero-underline" viewBox="0 0 260 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 12C76 3 178 2.5 256 11"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Digital Experiences.
              </h1>

              <p className="home-hero-subtitle">
                I&apos;m an AI Engineer and Full Stack Python Developer, passionate about building intelligent
                applications, scalable backend systems, and solving real-world problems.
              </p>

              <div className="home-hero-actions">
                <Link to="/projects" className="home-cta-primary">
                  <span>View My Projects</span>
                  <ArrowRight size={17} strokeWidth={2.2} />
                </Link>
                <a href={resume} target="_blank" rel="noopener noreferrer" className="home-cta-secondary">
                  <Download size={16} strokeWidth={2} />
                  <span>Download Resume</span>
                </a>
              </div>

              <div className="home-hero-socials">
                <SocialLinks />
              </div>
            </Reveal>
          </div>

          <div className="home-hero-stage">
            <div className="home-hero-rings" aria-hidden="true" />

            <div className="home-float-chip chip-left-1" aria-hidden="true">
              <span className="chip-badge chip-amber">
                <Code2 size={15} />
              </span>
              <span>Python</span>
            </div>
            <div className="home-float-chip chip-left-2" aria-hidden="true">
              <span className="chip-badge chip-teal">
                <Zap size={15} />
              </span>
              <span>FastAPI</span>
            </div>
            <div className="home-float-chip chip-left-3" aria-hidden="true">
              <span className="chip-badge chip-sky">
                <Layers size={15} />
              </span>
              <span>React Native</span>
            </div>

            <div className="home-float-chip chip-right-1" aria-hidden="true">
              <span className="chip-badge chip-violet">
                <Brain size={15} />
              </span>
              <span>AI &amp; ML</span>
            </div>
            <div className="home-float-chip chip-right-2" aria-hidden="true">
              <span className="chip-badge chip-cyan">
                <Cpu size={15} />
              </span>
              <span>Agentic AI</span>
            </div>
            <div className="home-float-chip chip-right-3" aria-hidden="true">
              <span className="chip-badge chip-blue">
                <Database size={15} />
              </span>
              <span>PostgreSQL</span>
            </div>

            <div className="home-hero-portrait">
              <img src={heroPortrait} alt="Portrait of Jagadeesh Yadav" />
            </div>
          </div>
        </div>
      </section>

      <div className="wrap home-stats-wrap">
        <div className="home-stats-strip" aria-label="Portfolio highlights">
          {heroStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="home-stat-cell">
                <span className="home-stat-badge" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div className="home-stat-text">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
                {index < heroStats.length - 1 && <div className="home-stat-sep" aria-hidden="true" />}
              </div>
            );
          })}
        </div>
      </div>

      <section className="home-section wrap">
        <div className="home-split-section">
          <Reveal className="home-section-intro">
            <span className="home-kicker-pill">WHO I AM</span>
            <h2>
              Passionate About Building <span>What&apos;s Next.</span>
            </h2>
            <p>
              I&apos;m an <strong>AI Engineer</strong> and <strong>Full Stack Python Developer</strong>, who loves
              turning complex problems into practical solutions using AI, Agentic workflows, and modern web &amp; mobile
              technologies.
            </p>
            <svg className="home-section-swish" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path
                d="M3 10C48 2.5 118 2 177 9"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </Reveal>

          <div className="home-cap-grid">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={i * 70} className="home-cap-card">
                  <span className="home-cap-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{cap.title}</h3>
                    <p>{cap.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-section wrap">
        <div className="home-split-projects">
          <Reveal className="home-section-intro">
            <span className="home-kicker-pill">FEATURED PROJECTS</span>
            <h2>
              Some of My Recent <span>Work.</span>
            </h2>
            <p>
              Here are a few projects that showcase my skills in AI, full-stack development, mobile apps, and real-time
              systems.
            </p>
            <Link to="/projects" className="home-outline-pill">
              <span>View All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="home-project-cards">
            {featuredProjectPreviews.map(({ project, summary, tags, variant }, i) => (
              <Reveal key={project.name} delay={i * 80} className="home-project-card">
                <ProjectPreviewArtwork variant={variant} />
                <div className="home-project-content">
                  <h3>{project.name}</h3>
                  <p>{summary}</p>
                  <div className="home-project-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="home-project-links">
                    <a href={person.github} target="_blank" rel="noopener noreferrer">
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                    {project.playstoreUrl ? (
                      <a href={project.playstoreUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalIcon size={14} />
                        <span>Play Store</span>
                      </a>
                    ) : (
                      <Link to="/projects">
                        <ExternalIcon size={14} />
                        <span>Case Study</span>
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section wrap">
        <div className="home-split-projects">
          <Reveal className="home-section-intro">
            <span className="home-kicker-pill">TECHNOLOGY</span>
            <h2>
              My Tech <span>Stack.</span>
            </h2>
            <p>A blend of modern technologies to build scalable and intelligent solutions.</p>
          </Reveal>

          <div className="home-arsenal-grid">
            {arsenalGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 75} className="home-arsenal-card">
                <h3>{group.title}</h3>
                <div className="home-arsenal-items">
                  {group.items.map((item) => (
                    <div key={item.name} className="home-arsenal-chip" title={item.name}>
                      <span className={`arsenal-badge tone-${item.tone}`}>{item.label}</span>
                      <span className="arsenal-label">{item.name}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-bottom-section wrap">
        <div className="home-bottom-grid">
          <Reveal className="home-exploring-card">
            <div className="home-exploring-copy">
              <div className="home-exploring-title">
                <Rocket size={19} strokeWidth={2} aria-hidden="true" />
                <h3>Currently Exploring</h3>
              </div>
              <ul>
                {exploringItems.map((item) => (
                  <li key={item}>
                    <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="home-exploring-art" aria-hidden="true">
              <Brain size={118} strokeWidth={1.1} />
            </div>
          </Reveal>

          <Reveal delay={90} className="home-connect-card">
            <div className="home-connect-top">
              <div className="home-connect-heading">
                <span className="home-connect-icon" aria-hidden="true">
                  <Handshake size={24} strokeWidth={1.8} />
                </span>
                <h3>Have an Idea? Let&apos;s Build Something Amazing.</h3>
              </div>
              <span className="home-open-badge">Open to opportunities</span>
            </div>
            <div className="home-connect-bottom">
              <p>
                I&apos;m always interested in building innovative products, collaborating on exciting projects and
                exploring new opportunities.
              </p>
              <a href={`mailto:${person.email}`} className="home-cta-primary home-connect-btn">
                <span>Let&apos;s Connect</span>
                <ArrowRight size={16} strokeWidth={2.2} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
