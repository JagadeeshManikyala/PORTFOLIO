import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, NextPage, PageIntro, Reveal, internCertificate } from "@/components/portfolio";
import { education, experienceInfo, keyStrengths } from "@/lib/portfolio";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education & Achievements — Nityaranjan Nayak" },
      {
        name: "description",
        content:
          "Education and professional achievements of Nityaranjan Nayak: BCA from Fakir Mohan University, 6-Month Intensive Internship at Abhivorn Technologies, Full Stack Java Developer certification from Naresh IT, and core strengths.",
      },
      { property: "og:title", content: "Education & Achievements — Nityaranjan Nayak" },
      { property: "og:description", content: "The formal learning, professional certifications, and milestones behind the work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

function Education() {
  return (
    <>
      <PageIntro
        index="05"
        eyebrow="EDUCATION"
        title="Built on curiosity"
        lead="A solid computer science foundation, industry-tested engineering experience, and a dedication to continuous technical advancement."
      />

      <section className="wrap education-section">
        <Reveal>
          <span className="section-kicker">
            <span className="asterisk">✳</span> FORMAL EDUCATION
          </span>
        </Reveal>
        <div className="education-list">
          {education.map((item, i) => (
            <Reveal key={item.school} delay={i * 70} className="education-row">
              <span className="education-year">{item.year}</span>
              <div>
                <h2>{item.school}</h2>
                <p>
                  {item.qualification}
                  {item.place ? ` · ${item.place}` : ""}
                </p>
              </div>
              <span className="education-result">{item.result}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cert-section">
        <div className="wrap">
          <Reveal>
            <span className="section-kicker">
              <span className="asterisk">✳</span> CERTIFICATION & STRENGTHS
            </span>
            <div className="cert-content">
              <div className="cert-credentials">
                <div className="cert-card">
                  <span className="small-label">01 / CERTIFICATION</span>
                  <h2>
                    Full Stack Java<br />
                    <em>Developer.</em>
                  </h2>
                  <p>Naresh IT · Ameerpet, Hyderabad</p>
                  <p style={{ fontSize: "14px", marginTop: "10px" }}>
                    Comprehensive hands-on training and certification covering Java 8+, Spring Boot, Microservices,
                    Hibernate, REST APIs, and Oracle SQL database design.
                  </p>
                </div>

                <div className="cert-card">
                  <span className="small-label">02 / INTERNSHIP EXPERIENCE</span>
                  <h2>
                    Information Technology<br />
                    <em>Intern.</em>
                  </h2>
                  <p>
                    {experienceInfo.company} · {experienceInfo.location}
                  </p>
                  <p style={{ fontSize: "14px", marginTop: "10px" }}>
                    Completed a 6-month intensive internship ({experienceInfo.internshipPeriod}) engineering
                    production cross-platform mobile applications using React Native, TypeScript, Expo, and backend APIs.
                  </p>
                  <a
                    href={internCertificate}
                    download="NITYARANJAN_NAYAK_INTERN_CERTIFICATE.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-download-link"
                    title="Download Official Certificate of Internship"
                  >
                    <Download size={15} /> DOWNLOAD INTERNSHIP CERTIFICATE <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="cert-strengths">
                <span className="small-label">KEY STRENGTHS & ACHIEVEMENTS</span>
                {keyStrengths.map((ks) => (
                  <p key={ks.title}>
                    <span>↗</span>
                    <span>
                      <strong style={{ color: "var(--foreground)", fontWeight: 600 }}>{ks.title}</strong> — {ks.detail}
                    </span>
                  </p>
                ))}
                <p>
                  <span>↗</span>
                  <span>
                    <strong style={{ color: "var(--foreground)", fontWeight: 600 }}>Production Mobile Engineering</strong> — Experienced in building, signing, and deploying production Android applications to the Google Play Store via Expo EAS Build.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <NextPage to="/contact" label="06" title="Get in touch" />
    </>
  );
}
