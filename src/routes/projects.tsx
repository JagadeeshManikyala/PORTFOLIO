import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, NextPage, PageIntro, Reveal } from "@/components/portfolio";
import { work } from "@/lib/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Nityaranjan Nayak" },
      {
        name: "description",
        content:
          "Explore VORQARD, Well Wisher, Limovi, Hospital Management System, and EchoMate — healthcare SaaS, AI, mobile, full-stack, and real-time projects.",
      },
      { property: "og:title", content: "Projects — Nityaranjan Nayak" },
      {
        property: "og:description",
        content: "Selected mobile, real-time, healthcare, and enterprise full-stack development projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageIntro
        index="03"
        eyebrow="PROJECTS"
        title="Selected work"
        lead="A comprehensive showcase of production systems and engineering projects shaped by real-world workflows, robust architectures, and dependable user experiences."
      />
      <section className="wrap projects-detail-list">
        {work.map((item, i) => (
          <Reveal key={item.name} delay={i * 80} className="project-detail">
            <div className="project-column-visual">
              <div className={`project-visual project-${item.tone}`}>
                <span className="visual-index">PROJECT / {item.number}</span>
                <span className="visual-symbol">{item.symbol}</span>
                <span className="visual-name">{item.name}</span>
              </div>
              <div className="project-visual-tags">
                <span className="small-label">TECH STACK / TOOLS</span>
                <div className="tag-row">
                  {item.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-info">
              <div className="project-header">
                <span className="small-label">
                  {item.category.toUpperCase()} / {item.number}
                </span>
                <h2>{item.name}</h2>
                {item.subtitle && <p className="project-subtitle">{item.subtitle}</p>}

                {item.playstoreUrl && (
                  <div>
                    <a
                      href={item.playstoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="playstore-link"
                      title={`View ${item.name} on Google Play Store`}
                    >
                      <span className="playstore-icon">▶</span> GET IT ON GOOGLE PLAY <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </div>

              <div className="project-body">
                <p>{item.description}</p>
                {item.metrics && item.metrics.length > 0 && (
                  <div className="project-metrics" aria-label="Project scale">
                    {item.metrics.map((metric) => (
                      <div key={metric.label} className="project-metric-card">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="project-info-rule" />
                <h3>WHAT I BUILT</h3>
                <ul>
                  {item.highlights.map((h) => (
                    <li key={h}>
                      <span>↗</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
      <NextPage to="/skills" label="04" title="Skills & tools" />
    </>
  );
}
