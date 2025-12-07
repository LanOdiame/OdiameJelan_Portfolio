import Link from "next/link";

export default function About() {
  return (
    <section id="about">
      <div className="about-container">
        <div className="profile-pic"></div>
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I'm <strong>Jelan Odiame</strong>, a student developer who enjoys learning new technologies
            and creating simple, practical projects.
          </p>
          <p>
            <strong>Skills:</strong><br/>
            HTML, CSS, Java<br/>
            UI/UX Design in Figma<br/>
            Problem Solving
          </p>

          {/* Resume button using Next.js Link */}
          <Link href="/resume" className="resume-btn">
            Download Resume
          </Link>
        </div>
      </div>
    </section>
  );
}
