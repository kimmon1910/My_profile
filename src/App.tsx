import { useState, type ReactNode } from "react";
import {
  activities,
  assetPath,
  education,
  interests,
  projects,
  skills,
  type Project,
  type ProjectCategory,
} from "./data/portfolio";

const categories: Array<"All work" | ProjectCategory> = [
  "All work",
  "UX/UI Design",
  "Data & Testing",
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-label">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="section-heading-main">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={`project-card${project.placeholder ? " project-card-placeholder" : ""}`}
    >
      {project.image ? (
        <a
          className="project-image-link"
          href={project.sourceUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} on the original portfolio`}
        >
          <img
            src={project.image}
            alt={`Original portfolio image for ${project.title}`}
            loading="lazy"
            decoding="async"
          />
          <span className="image-index">{String(index + 1).padStart(2, "0")}</span>
        </a>
      ) : (
        <div className="project-placeholder" aria-label="Project details unavailable">
          <span className="placeholder-mark" aria-hidden="true">＋</span>
          <span>Project details unavailable</span>
          <span className="image-index">{String(index + 1).padStart(2, "0")}</span>
        </div>
      )}
      <div className="project-card-copy">
        <div className="project-meta">
          <span>{project.category}</span>
          {project.placeholder && <span className="todo-label">TODO</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.tools && (
          <ul className="tag-list" aria-label="Tools">
            {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        )}
        {project.sourceUrl ? (
          <a
            className="text-link"
            href={project.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            View source project <ArrowIcon diagonal />
          </a>
        ) : (
          <span className="text-link text-link-muted">
            TODO: Add project details
          </span>
        )}
      </div>
    </article>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = projects.filter(
    (project) => activeCategory === "All work" || project.category === activeCategory,
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Napat Boonsej, home">
          <span className="wordmark-monogram">NB</span>
          <span className="wordmark-name">Napat Boonsej <small>Kimmon</small></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className={`menu-icon${menuOpen ? " is-open" : ""}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#activities" onClick={closeMenu}>Activities</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero page-shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Portfolio · Computer Science</p>
            <h1 id="hero-title">Napat<br /><span>Boonsej</span></h1>
            <p className="hero-intro">
              I’m Kimmon — a Computer Science graduate interested in thoughtful
              UX/UI, software, and data-driven problem solving.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button-light" href="#contact">Contact me</a>
            </div>
            <div className="hero-footnote">
              <span>Based on my published portfolio</span>
              <span className="footnote-line" />
              <span>Scroll to explore <span aria-hidden="true">↓</span></span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-frame">
              <img
                src={assetPath("images/profile/home-01.png")}
                alt="Napat Boonsej in his Thammasat University graduation gown"
                fetchPriority="high"
              />
            </div>
            <div className="hero-stamp" aria-hidden="true">
              <svg viewBox="0 0 140 140" fill="none">
                <path d="M71 12c32 1 57 25 58 57 1 31-23 58-54 59-33 1-59-24-59-56C16 39 39 13 71 12Z" />
                <path d="M73 18c27 2 49 23 49 51s-22 52-49 53c-29 1-51-21-52-49-2-29 22-53 52-55Z" />
                <path d="M48 72h45M71 49v46" />
              </svg>
              <span>Curious<br />by design</span>
            </div>
            <div className="photo-caption"><span>01 / 01</span><span>Computer Science · Thammasat University</span></div>
          </div>
          <div className="hero-side-note" aria-hidden="true">DESIGN · ANALYZE · BUILD</div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-inner">
            <span>UX / UI DESIGN</span><i>✳</i><span>DATA & ANALYTICS</span><i>✳</i>
            <span>SOFTWARE</span><i>✳</i><span>CONTINUOUS LEARNING</span><i>✳</i>
          </div>
        </div>

        <section className="content-section page-shell" id="about">
          <SectionHeading
            number="01"
            eyebrow="A little about me"
            title={<>Curious by nature.<br /><em>Analytical by habit.</em></>}
            description="A computer science background with interests across design, software, and data."
          />
          <div className="about-grid">
            <div className="about-story">
              <p className="lead-copy">
                I enjoy exploring new ideas, learning continuously, and finding
                practical answers in complex problems.
              </p>
              <p>
                My experience spans software engineering, creative UX/UI design,
                and data analytics. I’m interested in making sense of data,
                understanding user needs, and turning both into clear, usable
                solutions.
              </p>
              <p>
                I value thoughtful planning and collaboration, and I bring
                responsibility, adaptability, and a focus on meeting deadlines
                to the way I work.
              </p>
              <a className="text-link" href="mailto:napat.boonsej@gmail.com">
                Say hello <ArrowIcon diagonal />
              </a>
              <div className="interest-list">
                <span>Beyond the work</span>
                <ul>
                  {interests.map((interest) => <li key={interest}>{interest}</li>)}
                </ul>
              </div>
            </div>
            <div className="education-panel">
              <div className="panel-title"><span>Education</span><span>2015 — 2025</span></div>
              {education.map((item, index) => (
                <article className="education-item" key={item.institution}>
                  <span className="education-index">0{index + 1}</span>
                  <div>
                    <h3>{item.institution}</h3>
                    <p>{item.detail}</p>
                    <span className="education-dates">{item.dates}</span>
                    <span className="education-note">{item.note}</span>
                  </div>
                </article>
              ))}
              <div className="education-mark" aria-hidden="true">TU</div>
            </div>
          </div>
        </section>

        <section className="content-section section-soft" id="experience">
          <div className="page-shell">
            <SectionHeading
              number="02"
              eyebrow="Professional experience"
              title={<>Turning needs into<br /><em>clear requirements.</em></>}
              description="One verified internship, with work spanning business analysis, UX, and internal tools."
            />
            <article className="experience-card">
              <div className="experience-date">
                <span>JUN — DEC</span>
                <strong>2024</strong>
                <span>6 months</span>
              </div>
              <div className="experience-detail">
                <div className="experience-heading">
                  <div>
                    <span className="eyebrow">Cooperative education · Internship</span>
                    <h3>Business Analyst</h3>
                    <p className="company-name">Protoss Technology Co., Ltd.</p>
                  </div>
                  <span className="experience-number">01</span>
                </div>
                <p className="experience-summary">
                  Worked on the CALYPZO internal enterprise platform, focused
                  mainly on the CRM module and related internal tools.
                </p>
                <ul className="responsibility-list">
                  <li>Gathered and documented business requirements with internal stakeholders and HR.</li>
                  <li>Analyzed workflow pain points and proposed software extensions and feature improvements.</li>
                  <li>Mapped user journeys and wireframes in Figma; gained foundational experience with database structures for CRM integration.</li>
                </ul>
                <a
                  className="text-link"
                  href="https://sites.google.com/view/napat-boonsej-port-folio/work-experience"
                  target="_blank"
                  rel="noreferrer"
                >
                  View full work experience <ArrowIcon diagonal />
                </a>
              </div>
              <div className="experience-image-gallery">
                <figure>
                  <img
                    src={assetPath("images/experience/work-experience-01.jpg")}
                    alt="Protoss Technology logo from the original portfolio"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>Protoss Technology</figcaption>
                </figure>
                <figure>
                  <img
                    src={assetPath("images/experience/work-experience-02.png")}
                    alt="Business workflow diagram from the original portfolio"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>CALYPZO · Internal enterprise platform</figcaption>
                </figure>
              </div>
            </article>
          </div>
        </section>

        <section className="content-section page-shell" id="work">
          <SectionHeading
            number="03"
            eyebrow="Selected work"
            title={<>Made with a mix of<br /><em>logic & imagination.</em></>}
            description="Coursework and collaborative projects in UX/UI, data, and testing."
          />
          <div className="project-toolbar">
            <div className="filter-list" role="group" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  className={activeCategory === category ? "filter-button is-active" : "filter-button"}
                  type="button"
                  key={category}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="project-count">
              {String(visibleProjects.length).padStart(2, "0")} projects
            </span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="content-section section-ink" id="skills">
          <div className="page-shell">
            <SectionHeading
              number="04"
              eyebrow="Tools & skills"
              title={<>A toolkit for<br /><em>curiosity.</em></>}
              description="Skills and tools listed on my source portfolio."
            />
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="skill-group" key={skill.group}>
                  <div className="skill-heading">
                    <span>0{index + 1}</span>
                    <h3>{skill.group}</h3>
                  </div>
                  <ul>
                    {skill.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <div className="skills-footnote">
              <span>Tools represented as listed; no proficiency levels inferred.</span>
              <span className="footnote-line" />
              <span>Always learning</span>
            </div>
          </div>
        </section>

        <section className="content-section page-shell" id="activities">
          <SectionHeading
            number="05"
            eyebrow="Activities & learning"
            title={<>Learning happens<br /><em>with people.</em></>}
            description="Workshops and a campus activity listed in the published portfolio."
          />
          <div className="activity-layout">
            <div className="activity-list">
              {activities.map((activity, index) => (
                <article className="activity-item" key={activity.title}>
                  <span className="activity-index">0{index + 1}</span>
                  <div>
                    <span className="activity-date">{activity.date}</span>
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>
                  <ArrowIcon diagonal />
                </article>
              ))}
            </div>
            <div className="activity-gallery" aria-label="Original activity photographs">
              {activities.map((activity) => (
                <figure key={activity.image}>
                  <img
                    src={activity.image}
                    alt={`Original portfolio activity photo associated with ${activity.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </div>
          <div className="certificate-placeholder">
            <span className="certificate-symbol" aria-hidden="true">□</span>
            <div>
              <strong>Certificates</strong>
              <p>TODO: Add certificate images or documents if available. None were present in the accessible source pages.</p>
            </div>
            <span className="todo-label">PLACEHOLDER</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-shell contact-inner">
            <div className="contact-mark" aria-hidden="true">NB</div>
            <p className="eyebrow">Have a thoughtful challenge?</p>
            <h2>Let’s make<br /><em>something useful.</em></h2>
            <p className="contact-copy">
              I’m always glad to connect, exchange ideas, and learn about
              interesting work.
            </p>
            <a className="contact-link" href="mailto:napat.boonsej@gmail.com">
              napat.boonsej@gmail.com <ArrowIcon diagonal />
            </a>
            <div className="contact-bottom">
              <span>NAPAT BOONSEJ · KIMMON</span>
              <a href="#home">Back to top ↑</a>
              <span>Portfolio · 2026</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
