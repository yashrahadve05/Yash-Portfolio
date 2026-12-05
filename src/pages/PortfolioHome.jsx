import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  Braces,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioData } from "@/data/portfolio";
import { featuredProjects } from "@/data/projectCatalog";
import {
  SectionHeading,
  SocialLinks,
  Tags,
  ResourceLink,
} from "@/components/PortfolioUI";
import { ProjectDetailDialog } from "@/components/ProjectDetailDialog";
import { Contact } from "@/sections/Contact";
import { ProfileMetrics } from "@/sections/ProfileMetrics";
const { personalInfo, skills, experience, education, certifications } =
  portfolioData;
const skillGroups = [
  ["Languages", skills.languages, "sky", Code2],
  ["Development", skills.development, "amber", Database],
  ["Generative AI", skills.generativeAI, "teal", Braces],
  ["Tools & infra", skills.tools, "rose", Terminal],
];
const capabilities = [
  [
    "Full-Stack Development",
    "Connected applications, from responsive UI to persistent data.",
    ["React · TypeScript", "Node.js · Express", "MongoDB · PostgreSQL"],
    Layers,
  ],
  [
    "Generative AI",
    "Language models and workflows that support practical tasks.",
    ["LangChain · CrewAI", "OpenAI API · Gemini", "RAG pipelines"],
    Braces,
  ],
  [
    "Core Engineering",
    "A foundation in programming, APIs, and problem solving.",
    ["JavaScript · Python · C++", "REST APIs · Webhooks", "Dynamic routing"],
    Code2,
  ],
  [
    "Tools & Infrastructure",
    "A practical toolkit for developing and shipping software.",
    ["Git / GitHub · Linux", "Docker", "Tailwind CSS · Material UI"],
    Terminal,
  ],
];
function RotatingRole() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const start = () => {
      clearInterval(timer);
      setRole(0);
      if (!preference.matches)
        timer = setInterval(
          () => setRole((n) => (n + 1) % personalInfo.flipWords.length),
          3200,
        );
    };
    start();
    preference.addEventListener("change", start);
    return () => {
      clearInterval(timer);
      preference.removeEventListener("change", start);
    };
  }, []);
  return (
    <p className="hero-role">
      <span className="sr-only">{personalInfo.flipWords.join(", ")}</span>
      <span key={role} aria-hidden="true">
        {personalInfo.flipWords[role]}
      </span>
    </p>
  );
}
function SystemIllustration() {
  return (
    <aside
      className="system-illustration panel"
      aria-label="Full-stack and AI workflow illustration"
    >
      <p className="eyebrow">Product thinking / Full-stack engineering</p>
      <div className="system-products">
        <div>
          <strong>ResumeCraft AI</strong>
          <span>Resume assistance</span>
        </div>
        <div>
          <strong>CodeMastery</strong>
          <span>Coding practice</span>
        </div>
      </div>
      <div className="system-arrows">
        <ArrowDownRight />
        <ArrowDownLeft />
      </div>
      <div className="system-core">
        <Layers size={30} strokeWidth={1.2} />
        <span>FULL STACK × AI</span>
      </div>
      <div className="system-arrows">
        <ArrowUpRight />
        <ArrowUpLeft />
      </div>
      <p className="system-caption">
        Interface → API → Data → AI
        <br />
        <span>An illustration of the tools I work with.</span>
      </p>
    </aside>
  );
}
function HighlightedBio({ text }) {
  const names =
    /(Yash Kumar Rahadve|Full-Stack Developer|Generative AI|AI-Powered Product Development)/g;
  return text
    .split(names)
    .filter(Boolean)
    .map((part, i) =>
      [
        "Yash Kumar Rahadve",
        "Full-Stack Developer",
        "Generative AI",
        "AI-Powered Product Development",
      ].includes(part) ? (
        <strong key={i}>{part}</strong>
      ) : (
        part
      ),
    );
}
export function PortfolioHome() {
  const [project, setProject] = useState(null);
  return (
    <>
      <section
        id="home"
        className="hero-section wrap"
        aria-labelledby="hero-title"
      >
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">
              Hi, I’m Yash Kumar{" "}
              <span className="hero-wave" aria-hidden="true">
                👋
              </span>
            </h1>
            <RotatingRole />
            <p className="hero-summary">
              Building useful web applications with AI.
              <br />
              From thoughtful interfaces to reliable backend systems.
            </p>
            <div className="button-row">
              <a className="button" href="#contact">
                Contact
                <ArrowRight size={15} />
              </a>
              <a
                className="button button-outline"
                href="/assets/Yash_Kumar.Resume.pdf"
                download
              >
                <ArrowDown size={16} />
                Resume
              </a>
            </div>
            <SocialLinks email={false} />
          </div>
          <SystemIllustration />
        </div>
        <div className="technology-strip">
          <p className="eyebrow">Core technologies & frameworks</p>
          <ul>
            {[
              "React",
              "Node.js",
              "TypeScript",
              "PostgreSQL",
              "LangChain",
              "Gemini",
              "Docker",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <section id="projects" className="section wrap">
        <SectionHeading
          eyebrow="Selected work"
          title="Featured Products."
          description="Full-stack applications and AI tools, built around real problems."
          id="projects-title"
        />
        <div className="showcase-list">
          {featuredProjects.map((p, i) => (
            <article
              className={`showcase ${i % 2 ? "media-first" : ""}`}
              key={p.id}
            >
              <div className="showcase-copy">
                <p className="eyebrow">{p.category}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className="showcase-points">
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="button-row">
                  <button className="button" onClick={() => setProject(p)}>
                    Learn more
                    <ArrowRight size={15} />
                  </button>
                  {p.resources
                    .filter(([label]) => label === "Visit website")
                    .map(([label, href]) => (
                      <ResourceLink key={href} href={href}>
                        {label}
                      </ResourceLink>
                    ))}
                </div>
              </div>
              <button
                className="showcase-media"
                onClick={() => setProject(p)}
                aria-label={`Explore ${p.name}`}
              >
                <img
                  src={p.image}
                  alt={`${p.name} application preview`}
                  width="1200"
                  height="675"
                  loading="lazy"
                />
              </button>
            </article>
          ))}
        </div>
        <div className="section-action">
          <Link className="button button-outline" to="/projects">
            View all projects
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="capabilities-title">
        <SectionHeading
          eyebrow="Expertise & competence"
          title="Technical Capabilities."
          description="Building across interfaces, backend systems, and applied AI."
          id="capabilities-title"
        />
        <div className="capability-grid">
          {capabilities.map(([title, copy, items, Icon]) => (
            <article className="panel capability-card" key={title}>
              <Icon size={26} strokeWidth={1.4} />
              <h3>{title}</h3>
              <p>{copy}</p>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <ProfileMetrics />
      <section id="about" className="section wrap about-section">
        <SectionHeading
          eyebrow="About me"
          title="Engineering intelligence,"
          id="about-title"
        >
          <p className="about-subtitle">systematizing chaos.</p>
        </SectionHeading>
        <div className="about-grid">
          <div className="about-biography">
            {personalInfo.bio.split(/\n\s*\n/).map((text, i) => (
              <p key={i}>
                <HighlightedBio text={text.trim()} />
              </p>
            ))}
            <h3 className="credential-label">
              <GraduationCap size={18} />
              Education
            </h3>
            {education.map((edu) => (
              <article className="panel education-card" key={edu.degree}>
                <div>
                  <h4>{edu.degree}</h4>
                  <span>{edu.year}</span>
                </div>
                <p>{edu.school}</p>
                <small>
                  Relevant Coursework: Software Engineering, OS, OOPs, Data
                  Structures & Algorithms.
                </small>
              </article>
            ))}
          </div>
          <div className="about-skills">
            <h3 className="credential-label">Core skills</h3>
            {skillGroups.map(([label, items, color, Icon]) => (
              <div className={`skill-group ${color}`} key={label}>
                <h4>
                  <Icon size={15} />
                  {label}
                </h4>
                <Tags items={items} />
              </div>
            ))}
            <h3 className="credential-label">
              <Award size={18} />
              Professional certifications
            </h3>
            <div className="certification-grid">
              {certifications.map((cert) => (
                <article className="panel certification-card" key={cert.name}>
                  <h4>{cert.name}</h4>
                  <p>{cert.issuer}</p>
                  <small>{cert.period}</small>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="experience" className="section wrap">
        <SectionHeading
          eyebrow="Professional journey"
          title="Engineering Journey."
          id="experience-title"
        />
        <div className="experience-list">
          {experience.map((job) => (
            <article className="panel experience-card" key={job.id}>
              <div>
                <h3>{job.role}</h3>
                <p className="experience-company">{job.company}</p>
              </div>
              <p className="experience-period">{job.period}</p>
              <p className="experience-description">{job.description}</p>
            </article>
          ))}
        </div>
      </section>
      <Contact />
      <ProjectDetailDialog project={project} onClose={() => setProject(null)} />
    </>
  );
}
