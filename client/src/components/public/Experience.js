import React, { useEffect, useState } from "react";

import { getExperiences } from "../../services/api";

function Experience() {
  const [experiences, setExperiences] = useState([]);

  const fetchExperiences = async () => {
    try {
      const res = await getExperiences();

      setExperiences(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  return (
    <section className="experience-section" id="experience">
      {/* HEADER */}

      <div className="experience-header">
        <p className="experience-subtitle">MY JOURNEY</p>

        <h2 className="experience-title">Experience</h2>
      </div>

      {/* EXPERIENCE LIST */}

      <div className="experience-container">
        {experiences.map((exp) => (
          <div className="experience-card" key={exp._id}>
            <h3>{exp.position}</h3>

            <h4>{exp.company}</h4>

            <p className="experience-years">
              {exp.startYear} - {exp.endYear}
            </p>

            <p className="experience-description">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
