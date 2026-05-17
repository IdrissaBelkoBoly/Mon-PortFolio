import React, { useEffect, useState } from "react";

import { getSkills } from "../../services/api";

/* ICONS */
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiMysql,
  SiFigma,
  SiTailwindcss,
} from "react-icons/si";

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

  /* ================= ICON SYSTEM ================= */

  const icons = {
    react: <FaReact />,

    nodejs: <FaNodeJs />,
    "node js": <FaNodeJs />,

    express: <SiExpress />,

    mongodb: <SiMongodb />,
    "mongo db": <SiMongodb />,

    html: <FaHtml5 />,
    html5: <FaHtml5 />,

    css: <FaCss3Alt />,
    css3: <FaCss3Alt />,

    javascript: <FaJs />,
    js: <FaJs />,

    github: <FaGithub />,

    mysql: <SiMysql />,

    figma: <SiFigma />,

    python: <FaPython />,

    tailwind: <SiTailwindcss />,
    tailwindcss: <SiTailwindcss />,
  };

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
            {/* ICON */}

            <div className="skill-icon">
              {icons[skill.name.toLowerCase().trim()] || "🚀"}
            </div>

            <h3>{skill.name}</h3>

            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
