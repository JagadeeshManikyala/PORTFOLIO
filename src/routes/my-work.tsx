import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NextPage, Reveal } from "@/components/portfolio";
import { work } from "@/lib/portfolio";

export const Route = createFileRoute("/my-work")({
  head: () => ({
    meta: [
      { title: "My Work — Jagadeesh Yadav" },
      {
        name: "description",
        content:
          "Selected projects by Jagadeesh Yadav including VORQARD, Well Wisher, Limovi, Hospital Management System, and EchoMate.",
      },
      { property: "og:title", content: "My Work — Jagadeesh Yadav" },
      {
        property: "og:description",
        content: "Handpicked healthcare SaaS, AI, mobile, and full-stack software projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyWork,
});

function MyWork() {
  return (
    <>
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
      <NextPage to="/projects" label="03" title="Projects" />
    </>
  );
}
