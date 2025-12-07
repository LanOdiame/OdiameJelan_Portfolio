"use client"; // ✅ Makes this a Client Component

import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      const scrollPos = window.scrollY + 100; // offset for fixed header
      sections.forEach((section) => {
        if (
          section.offsetTop <= scrollPos &&
          section.offsetTop + section.offsetHeight > scrollPos
        ) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to scroll smoothly to section
  const scrollToSection = (id, e) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80, // adjust for header height
        behavior: "smooth",
      });
    }
  };

  return (
    <header>
      <nav>
        <h1>Jelan Odiame</h1>
        <ul>
          <li>
            <a
              href="#home"
              className={activeSection === "home" ? "active" : ""}
              onClick={(e) => scrollToSection("home", e)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={activeSection === "about" ? "active" : ""}
              onClick={(e) => scrollToSection("about", e)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={activeSection === "projects" ? "active" : ""}
              onClick={(e) => scrollToSection("projects", e)}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#resume"
              className={activeSection === "resume" ? "active" : ""}
              onClick={(e) => scrollToSection("resume", e)}
            >
              Resume
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeSection === "contact" ? "active" : ""}
              onClick={(e) => scrollToSection("contact", e)}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
