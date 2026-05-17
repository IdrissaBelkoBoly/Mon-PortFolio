import React, { useEffect, useState } from "react";

import { getEducations } from "../../services/api";

function Education() {
  const [educations, setEducations] = useState([]);

  const fetchEducations = async () => {
    try {
      const res = await getEducations();

      setEducations(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEducations();
  }, []);

  return (
    <section className="education-section" id="education">
      {/* HEADER */}

      <div className="education-header">
        <p className="education-subtitle">MY EDUCATION</p>

        <h2 className="education-title">Academic Journey</h2>
      </div>

      {/* CONTENT */}

      <div className="education-container">
        {educations.map((edu) => (
          <div className="education-card" key={edu._id}>
            <h3>{edu.degree}</h3>

            <h4>{edu.school}</h4>

            <p className="education-field">{edu.field}</p>

            <p className="education-years">
              {edu.startYear} - {edu.endYear}
            </p>

            <p className="education-description">{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
