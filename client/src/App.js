import React, { useEffect, useState } from "react";
import "./App.css";

const skillHighlights = [
  {
    title: "Frontend experiences",
    description: "Responsive interfaces with React, modern CSS, and thoughtful interactions.",
  },
  {
    title: "Full-stack building",
    description: "End-to-end product development with Node.js, APIs, and database-backed features.",
  },
  {
    title: "Attention to detail",
    description: "Clean architecture, maintainable code, and polished user experiences from start to finish.",
  },
];

const quickStats = [
  { label: "Focus", value: "Full Stack" },
  { label: "Stack", value: "React + Node" },
  { label: "Approach", value: "Modern UI" },
];

function App() {
  const [projects, setProjects] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <nav className="nav">
          <div className="nav-brand">
            <a href="#about">
              Varunkumar<span className="brand-dot">.</span>
            </a>
          </div>

          <button
            className={`nav-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((s) => !s)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <main className="container">
          <section id="about" className="hero">
            <aside className="avatar-card">
              <div className="avatar-frame">
                <div className="avatar float" aria-hidden="true">
                  <span>VK</span>
                </div>
              </div>
              <div className="avatar-card-content">
                <p className="eyebrow">Available for opportunities</p>
                <h2>Crafting modern products with clarity and care.</h2>
                <p>
                  From landing pages to full-stack solutions, I focus on clean interfaces,
                  responsive design, and dependable implementation.
                </p>

                <div className="stat-grid">
                  {quickStats.map((stat) => (
                    <div key={stat.label} className="mini-stat">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="hero-card">
              <p className="eyebrow">Full-stack developer • Student • Builder</p>
              <h1 className="hero-title">
                Building polished digital experiences with purpose.
              </h1>
              <p className="hero-sub">
                I’m Varunkumar, a Computer Science student focused on creating modern,
                scalable web applications with strong backend logic and thoughtful user
                interfaces.
              </p>

              <div className="cta-row">
                <a className="btn btn-primary" href="#projects">
                  View My Work
                </a>
                <a className="btn" href="#contact">
                  Let’s Talk
                </a>
              </div>

              <div className="hero-highlights">
                {skillHighlights.map((item) => (
                  <div key={item.title} className="highlight-pill">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="info-section">
            <div className="section-header">
              <div>
                <p className="section-kicker">Core strengths</p>
                <h2>Skills</h2>
              </div>
              <p className="section-sub">
                Technologies and approaches I use to bring ideas to life.
              </p>
            </div>

            <div className="grid skills-grid">
              <article className="card skill-card">
                <h3>HTML & CSS</h3>
                <p>Semantic layout, polished styling, and responsive UI systems.</p>
              </article>
              <article className="card skill-card">
                <h3>JavaScript</h3>
                <p>Modern ES6+ syntax, interactive components, and smooth UX logic.</p>
              </article>
              <article className="card skill-card">
                <h3>React.js</h3>
                <p>Component-driven interfaces with reusable patterns and maintainable code.</p>
              </article>
              <article className="card skill-card">
                <h3>Node.js & Express</h3>
                <p>RESTful APIs, server-side logic, and reliable backend integrations.</p>
              </article>
              <article className="card skill-card">
                <h3>MongoDB / SQL</h3>
                <p>Data modeling, storage strategies, and efficient product workflows.</p>
              </article>
            </div>
          </section>

          <section id="projects" className="info-section">
            <div className="section-header">
              <div>
                <p className="section-kicker">Selected work</p>
                <h2>Projects</h2>
              </div>
              <p className="section-sub">
                A snapshot of recent work built with practical product thinking.
              </p>
            </div>

            {projects.length === 0 ? (
              <div className="card empty-state">
                <p>🚧 No projects found yet.</p>
                <p>
                  Make sure your backend is running or add projects to see them here.
                </p>
              </div>
            ) : (
              <div className="grid project-grid">
                {projects.map((project, index) => (
                  <article key={index} className="card project-card">
                    <h3>{project.title || "Untitled Project"}</h3>
                    <p className="project-desc">
                      {project.description || "No description provided."}
                    </p>

                    <div className="project-tags">
                      {project.tech?.map((tech, i) => (
                        <span key={i} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn small"
                        >
                          GitHub
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="btn small btn-primary"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="contact" className="info-section">
            <div className="contact-panel card">
              <div>
                <p className="section-kicker">Let’s connect</p>
                <h2>Ready to build something meaningful together?</h2>
                <p className="section-sub contact-copy">
                  I’m interested in collaborative projects, freelance work, and opportunities
                  where strong UI and reliable development matter.
                </p>
              </div>

              <div className="contact-list">
                <a href="mailto:varunmb07@gmail.com">varunmb07@gmail.com</a>
                <a href="tel:+916363745012">+91-6363745012</a>
              </div>
            </div>
          </section>
        </main>
      </header>
    </div>
  );
}

export default App;