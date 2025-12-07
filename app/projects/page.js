export default function Projects() {
  return (
    <section id="projects" className="fade-in">
      <h2>My Projects</h2>
      <div className="project-container">
        <div className="project-card">
          <h3>Project 1</h3>
          <img src="/html logo.webp" alt="HTML CSS JS" />
          <p>A simple web app built with HTML, CSS, and Java.</p>
        </div>

        <div className="project-card">
          <h3>Project 2</h3>
          <img src="/Figma.webp" alt="Figma" />
          <p>Designed a responsive portfolio website using Figma.</p>
        </div>

        <div className="project-card">
          <h3>Project 3</h3>
          <img src="/java logo.webp" alt="Java" />
          <p>Developed a console-based Java application demonstrating OOP concepts.</p>
        </div>
      </div>
    </section>
  )
}
