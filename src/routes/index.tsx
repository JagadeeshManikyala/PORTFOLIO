import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, portrait, resume, Reveal, SocialLinks } from "@/components/portfolio";
import { education, experienceInfo, person, skills, work } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        name: "google-site-verification",
        content: "zUDMnuHm16_c6p7IDf0g2FLDXt1tc1CUfe6USV4qEeI",
      },
      { title: "Nityaranjan Nayak | Software Developer" },
      {
        name: "description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
      {
        name: "keywords",
        content:
          "Nityaranjan Nayak,Java Developer, React Native Developer, Hyderabad, Software Engineer, Portfolio",
      },
      { property: "og:title", content: "Nityaranjan Nayak | Software Developer" },
      {
        property: "og:description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nityaranjan Nayak | Software Developer" },
      {
        name: "twitter:description",
        content:
          "Portfolio of Nityaranjan Nayak, a Software Developer based in Hyderabad specializing in mobile and web applications, Java Developer.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-portrait">
          <img src={portrait} alt="" />
        </div>
        <div className="hero-content wrap">
          <div className="hero-topline">
            <span>
              <span className="asterisk">✳</span> PORTFOLIO / 2026
            </span>
            <span>JAVA · REACT NATIVE · FULL STACK</span>
          </div>
          <div className="hero-main">
            <Reveal>
              <p className="hero-greeting">
                HELLO, I'M NITYARANJAN NAYAK <span className="wave">✳</span>
              </p>
              <h1>
                Building
                <br />
                <em>what's next</em>
                <span className="period">.</span>
              </h1>
              <p className="hero-description">
                Full-stack Java & mobile developer turning complex requirements into intuitive, reliable, and production-ready applications.
              </p>
              <div className="hero-cta-row">
                <Link to="/projects" className="primary-cta">
                  EXPLORE MY WORK <ArrowUpRight size={19} />
                </Link>
                <a href={resume} target="_blank" rel="noopener noreferrer" className="text-cta">
                  VIEW RÉSUMÉ <Download size={16} />
                </a>
              </div>
            </Reveal>
          </div>
          <div className="hero-bottom">
            <a href="#selected-work" aria-label="Scroll to selected work">
              SCROLL TO EXPLORE <ArrowDown size={16} />
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">
          DESIGN. DEVELOP. DELIVER.
        </div>
      </section>

      <section className="home-about wrap">
        <Reveal className="home-about-head">
          <span className="section-kicker">
            <span className="asterisk">✳</span> THE PERSON BEHIND THE CODE
          </span>
        </Reveal>
        <Reveal>
          <p className="statement">
            I create <span>practical digital products</span> that make complicated things feel simple.
          </p>
        </Reveal>
        <Reveal className="home-about-bottom">
          <p>
            From secure hospital systems to live-tracking mobile apps on the Google Play Store, I work across the stack
            with curiosity, care, and a dedication to building software that performs dependably under real production conditions.
          </p>
          <Link to="/about" className="arrow-link">
            MORE ABOUT ME <ArrowUpRight size={19} />
          </Link>
        </Reveal>
      </section>

      <section className="work-section" id="selected-work">
        <div className="wrap">
          <Reveal className="section-heading">
            <div>
              <span className="section-kicker">
                <span className="asterisk">✳</span> HANDPICKED WORKS
              </span>
              <h2>
                Selected <em>projects.</em>
              </h2>
            </div>
            <Link to="/projects" className="arrow-link">
              ALL PROJECTS <ArrowUpRight size={19} />
            </Link>
          </Reveal>
          <div className="project-list">
            {work.map((project) => (
              <Reveal key={project.name} delay={60}>
                <Link to="/projects" className={`project-row project-${project.tone}`}>
                  <span className="project-row-index">{project.number} /</span>
                  <div className="project-row-text">
                    <h3>{project.name}</h3>
                    <p>
                      {project.category}
                      {project.playstoreUrl ? " · Google Play Store" : ""}
                    </p>
                  </div>
                  <div className="project-row-art">
                    <span>{project.symbol}</span>
                  </div>
                  <ArrowUpRight className="project-row-arrow" strokeWidth={1.2} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="expertise-section wrap">
        <Reveal className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="asterisk">✳</span> TOOLKIT & THINKING
            </span>
            <h2>
              What I <em>work with.</em>
            </h2>
          </div>
        </Reveal>
        <div className="expertise-grid">
          {skills.slice(0, 4).map((group, i) => (
            <Reveal key={group.title} delay={i * 65} className="expertise-item">
              <span className="expertise-number">{group.number} /</span>
              <h3>{group.title}</h3>
              <p>{group.items.slice(0, 6).join(" · ")}</p>
            </Reveal>
          ))}
        </div>
        <Link to="/skills" className="arrow-link expertise-more">
          EXPLORE ALL SKILLS <ArrowUpRight size={19} />
        </Link>
      </section>

      <section className="feature-band">
        <div className="wrap feature-band-inner">
          <Reveal>
            <span className="section-kicker">
              <span className="asterisk">✳</span> CURRENTLY BUILDING
            </span>
            <h2>
              Code with
              <br />
              <em>real impact.</em>
            </h2>
          </Reveal>
          <Reveal className="feature-band-right">
            <span className="big-plus">+</span>
            <p>
              Engineering production mobile applications at {experienceInfo.company} across HR management, healthcare caretaker
              booking, and digital gold assets, backed by hands-on full-stack Java architecture.
            </p>
            <Link to="/experience" className="arrow-link">
              MY EXPERIENCE <ArrowUpRight size={19} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="home-credentials wrap">
        <Reveal className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="asterisk">✳</span> THE FOUNDATION
            </span>
            <h2>
              Always <em>learning.</em>
            </h2>
          </div>
        </Reveal>
        <div className="credentials-grid">
          <Reveal className="credential">
            <span className="small-label">EDUCATION / 2021 — 2024</span>
            <h3>{education[0].qualification}</h3>
            <p>
              {education[0].school}, {education[0].place}
            </p>
            <strong>{education[0].result}</strong>
          </Reveal>
          <Reveal className="credential" delay={100}>
            <span className="small-label">CERTIFICATION / FULL STACK</span>
            <h3>Full Stack Java Developer</h3>
            <p>Naresh IT · Ameerpet, Hyderabad</p>
            <strong>Certified</strong>
          </Reveal>
          <Reveal className="credential" delay={200}>
            <span className="small-label">INTERNSHIP / 6 MONTHS</span>
            <h3>React Native Developer Intern</h3>
            <p>{experienceInfo.company} · Hyderabad</p>
            <strong>Completed & Certified</strong>
          </Reveal>
        </div>
        <Link to="/education" className="arrow-link credentials-more">
          EDUCATION & ACHIEVEMENTS <ArrowUpRight size={19} />
        </Link>
      </section>

      <section className="contact-teaser">
        <div className="wrap">
          <Reveal>
            <span className="section-kicker">
              <span className="asterisk">✳</span> OPEN TO WHAT'S NEXT
            </span>
            <h2>
              Have something
              <br />
              <em>in mind?</em>
            </h2>
            <a href={`mailto:${person.email}`} className="contact-teaser-link">
              LET'S CONNECT <ArrowRight size={22} />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
