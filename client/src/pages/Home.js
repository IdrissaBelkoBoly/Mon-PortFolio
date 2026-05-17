import React, { useEffect, useRef, useState } from "react";

import * as THREE from "three";

import NET from "vanta/dist/vanta.net.min";

import Navbar from "../components/Navbar";

import Profile from "../components/public/Profile";
import Skills from "../components/public/Skills";
import PublicProjects from "../components/public/Projects";
import Education from "../components/public/Education";
import Experience from "../components/public/Experience";
import Contact from "../components/public/Contact";

function Home() {
  const [activeSection, setActiveSection] = useState("profile");

  const vantaRef = useRef(null);

  useEffect(() => {
    const effect = NET({
      el: vantaRef.current,

      THREE,

      mouseControls: true,
      touchControls: true,
      gyroControls: false,

      minHeight: 200.0,
      minWidth: 200.0,

      scale: 1.0,
      scaleMobile: 1.0,

      color: 0x38bdf8,

      backgroundColor: 0x0f172a,

      points: 10,

      maxDistance: 22,

      spacing: 18,
    });

    return () => {
      if (effect) effect.destroy();
    };
  }, []);

  return (
    <div ref={vantaRef} className="home-layout">
      {/* SIDEBAR */}
      <Navbar
        setActiveSection={setActiveSection}
        activeSection={activeSection}
      />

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
