import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, NextPage, PageIntro, Reveal, internCertificate } from "@/components/portfolio";
import { experienceInfo, experienceProjects } from "@/lib/portfolio";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Nityaranjan Nayak" },
      {
        name: "description",
        content:
          "Explore Nityaranjan Nayak's engineering experience at Abhivorn Technologies Pvt Ltd building production mobile applications with React Native, TypeScript, Expo, and backend integrations.",
      },
      { property: "og:title", content: "Experience — Nityaranjan Nayak" },
      {
        property: "og:description",
        content: "Production-focused mobile engineering across HR tech, healthcare caretaker booking, and digital gold platforms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <>
      <PageIntro
        index="02"
        eyebrow="EXPERIENCE"
        title="Work in motion"
        lead="Engineering dependable mobile applications and scalable digital solutions for high-impact enterprise, healthcare, and consumer workflows."
      />
      <section className="wrap detail-list">
        <Reveal>
          <div className="timeline-header" style={{ alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <span className="small-label">{experienceInfo.company.toUpperCase()}</span>
              <p style={{ margin: "4px 0 0", color: "var(--dim)", fontSize: "14px" }}>
                {experienceInfo.role} · {experienceInfo.period} ({experienceInfo.location})
              </p>
              <p style={{ margin: "2px 0 0", color: "var(--azure)", fontSize: "12px", fontFamily: "var(--font-mono)" }}>
                Prior: {experienceInfo.internshipRole} ({experienceInfo.internshipPeriod})
              </p>
            </div>
            <a
              href={internCertificate}
              download="NITYARANJAN_NAYAK_INTERN_CERTIFICATE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cert-download-link"
              style={{ marginTop: 0 }}
              title="Download Internship Certificate from Abhivorn Technologies"
            >
              <Download size={14} /> DOWNLOAD INTERNSHIP CERTIFICATE <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>

        {experienceProjects.map((item, i) => (
          <Reveal key={item.name} delay={i * 100} className="detail-item">
            <div className="detail-aside">
              <div>
                <span className="detail-index">{item.number} /</span>
                <div className="detail-symbol">{item.symbol}</div>
              </div>
              <div className="detail-aside-tags">
                <span className="small-label">TECH STACK</span>
                <div className="tag-row">
                  {item.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="detail-main">
              <span className="small-label">
                {item.company?.toUpperCase()} · {item.period.toUpperCase()}
              </span>
              <h2>{item.name}</h2>
              <p className="detail-category">{item.category}</p>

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

              <p className="detail-description">{item.description}</p>
              <div className="detail-highlights">
                {item.highlights.map((h) => (
                  <div key={h}>
                    <span>↗</span>
                    {h}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
      <NextPage to="/projects" label="03" title="Projects" />
    </>
  );
}
