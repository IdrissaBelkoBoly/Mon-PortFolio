import Navbar from "../components/Navbar";

import Skills from "../components/public/Skills";
import PublicProjects from "../components/public/Projects";
import Education from "../components/public/Education";
import Experience from "../components/public/Experience";
import Contact from "../components/public/Contact";
import Profile from "../components/public/Profile";

function Home() {
  return (
    <>
      <Navbar />

      <Profile />

      <Skills />

      <PublicProjects />

      <Education />

      <Experience />

      <Contact />
    </>
  );
}

export default Home;



















import React from "react";

function Navbar() {

  return (
    <nav className="navbar">
      {/* LOGO */}

      <div className="logo">
        I<span>BB</span>
      </div>

      {/* MENU */}

      <div className="nav-links">
        <a href="#home">HOME</a>

        <a href="#profile">Profil</a>

        <a href="#skills">SKILLS</a>

        <a href="#projects">PROJECTS</a>

        <a href="#education">EDUCATION</a>

        <a href="#experience">EXPERIENCE</a>

        <a href="#contact">CONTACT</a>
      </div>

      {/* RIGHT SIDE */}

      <div className="navbar-right">
        {/* DOWNLOAD CV */}

        <a href="/cv.pdf" download className="cv-btn">
          DOWNLOAD CV
        </a>
      </div>
    </nav>
  );
}

export default Navbar;






















import React, { useState } from "react";

import Navbar from "../components/Navbar";

import Profile from "../components/public/Profile";
import Skills from "../components/public/Skills";
import PublicProjects from "../components/public/Projects";
import Education from "../components/public/Education";
import Experience from "../components/public/Experience";
import Contact from "../components/public/Contact";

function Home() {
  const [activeSection, setActiveSection] = useState("profile");

  return (
    <div className="home-layout">
      {/* SIDEBAR */}
      <Navbar setActiveSection={setActiveSection}
      activeSection={activeSection} />

      {/* CONTENT */}
      <div key={activeSection} className="home-main fade-section">
        {activeSection === "profile" && <Profile />}

        {activeSection === "skills" && <Skills />}

        {activeSection === "projects" && <PublicProjects />}

        {activeSection === "education" && <Education />}

        {activeSection === "experience" && <Experience />}

        {activeSection === "contact" && <Contact />}
      </div>
    </div>
  );
}

export default Home;






















import React, { useEffect, useState } from "react";

import { getSkills } from "../../services/api";

function Skills() {
  const [skills, setSkills] = useState([]);

  /* ================= FETCH ================= */

  const fetchSkills = async () => {
    try {
      const res = await getSkills();

      setSkills(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <section className="skills-section" id="skills">
      {/* HEADER */}

      <div className="skills-header">
        <p className="skills-subtitle">MY SKILLS</p>

        <h2 className="skills-title">Technologies I Use</h2>
      </div>

      {/* LIST */}

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill._id}>
            <h3>{skill.name}</h3>

            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

