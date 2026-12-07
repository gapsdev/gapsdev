import type { Metadata } from "next";
import ConstructionPage from "./construction-page";
import ThemeToggle from "./theme-toggle";

const showConstructionPage = true;

export const metadata: Metadata = showConstructionPage
  ? {
      title: "Under Construction | gapsdev",
      description: "Sheera Mae Beltran’s portfolio is getting an update. Check back soon.",
    }
  : {};

const projects = [
  { company: "Oracle NetSuite", location: "Makati, PH", role: "Web Design Specialist", period: "Aug 2021 — Present", highlights: ["Designed and optimized responsive web pages and digital assets aligned with Oracle NetSuite standards.", "Collaborated with marketing and product teams on layouts and campaign materials.", "Managed updates, QA, and content enhancements for performance and consistency."] },
  { company: "Freelance", location: "Remote", role: "WP Front-End Developer & Project Manager", period: "Apr 2019 — Present", highlights: ["Developed and customized WordPress websites with modern front-end practices, themes, and page builders.", "Managed projects end to end, from client requirements and timelines to design and development.", "Optimized sites for performance, usability, and SEO while coordinating with clients and collaborators."] },
  { company: "R6 Digital", location: "Australia", role: "WP Front-End Developer", period: "May 2020 — Jun 2020", highlights: ["Built and customized WordPress websites using modern front-end frameworks, themes, and plugins.", "Translated UX/UI designs into responsive, high-performance pages with clean, scalable code.", "Worked with designers and strategists to deliver optimized, user-focused digital experiences."] },
  { company: "AWORK Web Agency", location: "Denmark", role: "WP Front-End Developer", period: "Aug 2019 — Apr 2020", highlights: ["Developed and customized WordPress sites tailored to client branding and functional requirements.", "Converted Figma and Adobe XD designs into responsive, accessible, and performance-optimized builds.", "Collaborated with designers and project managers to deliver high-quality websites on schedule."] },
];

const skills = [
  { title: "Front-end development", description: "HTML, CSS, JavaScript, and mobile-first implementation." },
  { title: "WordPress", description: "Custom themes, page builders, SEO, and PHP theme editing." },
  { title: "Web delivery", description: "Figma and Adobe XD implementation, performance, QA, and Git." },
];

export default function Home() {
  if (showConstructionPage) return <ConstructionPage />;

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a className="wordmark" href="#top">gapsdev<span>.</span></a>
          <nav className="navigation" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="content">
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">Front-end developer &amp; WordPress specialist</p>
            <h1 id="hero-title">Thoughtful design. <span>Reliable code.</span></h1>
            <p className="hero-description">
              I’m Sheera Mae Beltran. I build responsive, accessible websites that are easy to use and maintain.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="mailto:gapsdeveloper@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-window">
              <div className="art-toolbar"><i /><i /><i /></div>
              <div className="art-canvas">
                <div className="art-pattern">
                  <i className="art-orb" /><i className="art-arch" />
                  <i className="art-lines" /><i className="art-sun" />
                </div>
                <div className="art-layout"><i /><i /><i /></div>
              </div>
            </div>
          </div>

          <div className="hero-meta">
            <span>Cabagan, Isabela, Philippines</span>
            <span className="availability"><i aria-hidden="true" /> Available for select work</span>
          </div>
        </section>

        <section className="container section-grid" id="work" aria-labelledby="work-title">
          <div>
            <p className="eyebrow">Professional experience</p>
            <h2 id="work-title">Where I’ve worked.</h2>
          </div>
          <div className="experience">
            {projects.map((project) => (
              <details className="experience-entry" key={project.company}>
                <summary>
                  <span>
                    <span className="experience-company">{project.company}</span>
                    <span className="experience-role">{project.role}</span>
                  </span>
                  <span className="experience-meta">
                    <span>{project.period}</span>
                    <span>{project.location}</span>
                  </span>
                  <span className="disclosure-icon" aria-hidden="true" />
                </summary>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="container section-grid">
            <div>
              <p className="eyebrow">About me</p>
              <h2 id="about-title">Hello, I’m Sheera.</h2>
            </div>
            <div>
              <p className="about-intro">
                I’m a web design specialist at Oracle NetSuite and a freelance WordPress developer. I turn designs into accessible websites and refine them through feedback, testing, and iteration.
              </p>
              <h3 className="skills-heading">Core skills</h3>
              <dl className="skills">
                {skills.map((skill) => (
                  <div key={skill.title}>
                    <dt>{skill.title}</dt>
                    <dd>{skill.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="container site-footer" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>Have a project in mind?</h2>
        <a className="email-link" href="mailto:gapsdeveloper@gmail.com">gapsdeveloper@gmail.com <span aria-hidden="true">↗</span></a>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Sheera Mae Beltran</span>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/gapsdev/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="tel:+639479781283">+63 947 978 1283</a>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
