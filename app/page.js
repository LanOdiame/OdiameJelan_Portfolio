import Link from "next/link";

export default function Home() {
  return (
    <>
{/* ================= HOME ================= */}
<section id="home" className="fade-in">
  <div className="home-content">
    <div className="circle"></div>
    <h2 className="intro-text">Hi, I'm Jelan Odiame</h2>
    <p>Designing and building projects that bring ideas to life.</p>

    <div
      className="home-buttons"
      style={{
        marginTop: "20px",
        display: "flex",
        gap: "15px",
        justifyContent: "center",
      }}
    >
      <a href="#about" className="btn">
        View My Profile
      </a>
    </div>
  </div>
</section>


 {/* ================= ABOUT ================= */}
<section id="about">
  <div className="about-container">
    <div className="profile-pic"></div>

    <div className="about-text">
      <h2>About Me</h2>
      <p>
        I’m <strong>Jelan Odiame</strong>, a student developer who enjoys learning new technologies 
        and creating simple, practical projects. I love combining creativity and code to bring ideas to life.
      </p>


      <ul>
        <li>HTML, CSS, Java</li>
        <li>UI/UX Design in Figma</li>
        <li>Problem Solving</li>
      </ul>

      <a
        href="/Jelan-Resume.pdf"
        className="resume-btn"
        download
        style={{ marginTop: "20px", display: "inline-block" }}
      >
        Download Resume
      </a>
    </div>
  </div>
</section>

{/* ================= PROJECTS ================= */}
<section id="projects">
  <div className="projects-container">
    <h2>My Projects</h2>

    <div className="project-container">
      <div className="project-card">
        <h3>Project 1</h3>
        <img src="/html logo.webp" alt="HTML CSS JS" />
        <p>A simple web app built with HTML, CSS, and JavaScript.</p>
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

    {/* Back to Home Button */}
    <div style={{ marginTop: "120px", textAlign: "center" }}>
      <a href="#home" className="btn">Back to Home</a>
    </div>

  </div>
</section>

{/* ================= RESUME ================= */}
<section id="resume" style={{ marginTop: "-120px" }}>
  <div className="resume-container" style={{ paddingTop: "0" }}>
    <h2 style={{ marginBottom: "10px" }}>Resume</h2>

    <div className="resume-preview" style={{ marginTop: "140" }}>
      Resume Preview Here
    </div>

    <a
      href="/Jelan-Resume.pdf"
      className="resume-btn"
      download
      style={{ marginTop: "10px", display: "inline-block" }}
    >
      Download PDF
    </a>
  </div>
</section>


      {/* ================= CONTACT ================= */}
      <section id="contact">
        <div className="contact-container">
          <h2>Contact Me</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>

            <button className="btn" type="submit">
              Send
            </button>
          </form>

          <div className="contact-info">
          </div>
        </div>
      </section>
    </>
  );
}
