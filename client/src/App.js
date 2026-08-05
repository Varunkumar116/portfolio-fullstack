import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch data from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        
        {/* NAVBAR */}
        <nav className="nav glass">
          <div className="nav-brand">
            <a href="#home">Varunkumar<span className="brand-dot">.</span></a>
          </div>

          <button
            className={`nav-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(s => !s)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>

        <main className="container">

          {/* HERO SECTION */}
          <section id="about" className="hero">
            <div className="hero-card">
              <h1 className="hero-title">Hi — I'm Varunkumar</h1>
              <p className="hero-sub">
                Computer Science engineering student specializing in building modern,
                scalable full-stack web applications with clean UI & strong backend logic.
              </p>

              <div className="cta-row">
                <a className="btn btn-primary" href="#projects">🚀 View My Work</a>
                <a className="btn" href="#contact">📩 Contact Me</a>
              </div>
            </div>

            <aside className="avatar-card">
              <div className="avatar float"></div>
            </aside>
          </section>

          {/* SKILLS */}
          <section id="skills">
            <h2>Skills</h2>
            <p className="section-sub">Technologies I work with</p>

            <ul className="grid">
              <li className="card">HTML & CSS</li>
              <li className="card">JavaScript (ES6+)</li>
              <li className="card">React.js</li>
              <li className="card">Node.js & Express</li>
              <li className="card">MongoDB / SQL</li>
            </ul>
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <h2>Projects</h2>
            <p className="section-sub">
              Some of the work I've built recently
            </p>

            {projects.length === 0 ? (
              <div className="card" style={{ textAlign: "center" }}>
                <p>🚧 No projects found.</p>
                <p style={{ opacity: 0.7 }}>
                  Make sure your backend is running or add projects.
                </p>
              </div>
            ) : (
              <div className="grid">
                {projects.map((project, index) => (
                  <article key={index} className="card project-card">

                    <h3>{project.title || "Untitled Project"}</h3>

                    <p className="project-desc">
                      {project.description || "No description provided."}
                    </p>

                    {/* TAGS */}
                    <div className="project-tags">
                      {project.tech?.map((tech, i) => (
                        <span key={i} className="tag">{tech}</span>
                      ))}
                    </div>

                    {/* BUTTONS */}
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="btn small">
                          GitHub
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="btn small btn-primary">
                          Live Demo
                        </a>
                      )}
                    </div>

                  </article>
                ))}
              </div>
            )}
          </section>

          {/* CONTACT */}
          <section id="contact">
            <h2>Contact</h2>
            <p className="section-sub">Let's build something together</p>

            <div className="card" style={{ maxWidth: "500px" }}>
              <p>Email: <a href="mailto:varunmb07@gmail.com">varunmb07@gmail.com</a></p>
              <p>Phone: +91-6363745012</p>
            </div>
          </section>

        </main>
      </header>
    </div>
  );
}

export default App;