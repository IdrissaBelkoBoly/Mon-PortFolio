import React from "react";

function Navbar({ setActiveSection, activeSection }) {
  return (
    <div className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">
        I<span>BB</span>
      </div>

      {/* MENU */}
      <div className="sidebar-links">
        <button
          className={activeSection === "profile" ? "active" : ""}
          onClick={() => setActiveSection("profile")}
        >
          Profile
        </button>

        <button
          className={activeSection === "skills" ? "active" : ""}
          onClick={() => setActiveSection("skills")}
        >
          Skills
        </button>

        <button
          className={activeSection === "projects" ? "active" : ""}
          onClick={() => setActiveSection("projects")}
        >
          Projects
        </button>

        <button
          className={activeSection === "education" ? "active" : ""}
          onClick={() => setActiveSection("education")}
        >
          Education
        </button>

        <button
          className={activeSection === "experience" ? "active" : ""}
          onClick={() => setActiveSection("experience")}
        >
          Experience
        </button>

        <button
          className={activeSection === "contact" ? "active" : ""}
          onClick={() => setActiveSection("contact")}
        >
          Contact
        </button>
      </div>

      {/* CV BUTTON */}
      <a href="/cv.pdf" download className="sidebar-cv-btn">
        Download CV
      </a>
    </div>
  );
}

export default Navbar;
