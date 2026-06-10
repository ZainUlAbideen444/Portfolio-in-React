function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        <div className="project-card">
          <h3>Crypto Dashboard</h3>
          <p>React + Node.js trading UI</p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Modern responsive portfolio</p>
        </div>

        <div className="project-card">
          <h3>Task Manager</h3>
          <p>To-do app with CRUD features</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;