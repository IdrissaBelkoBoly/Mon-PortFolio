import React, { useEffect, useState } from "react";

import {
  getExperiences,
  createExperience,
  deleteExperience,
} from "../../services/api";

function ManageExperience() {
  /* STATES */

  const [experiences, setExperiences] = useState([]);

  const [company, setCompany] = useState("");

  const [position, setPosition] = useState("");

  const [startYear, setStartYear] = useState("");

  const [endYear, setEndYear] = useState("");

  const [description, setDescription] = useState("");

  /* FETCH */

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

  /* CREATE */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await createExperience(
        {
          company,
          position,
          startYear,
          endYear,
          description,
        },
        token,
      );

      /* RESET */

      setCompany("");

      setPosition("");

      setStartYear("");

      setEndYear("");

      setDescription("");

      fetchExperiences();
    } catch (error) {
      console.log(error);
    }
  };

  /* DELETE */

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await deleteExperience(id, token);

      fetchExperiences();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-experience-section">
      {/* HEADER */}

      <div className="manage-experience-header">
        <p className="manage-experience-subtitle">ADMIN PANEL</p>

        <h2 className="manage-experience-title">Manage Experience</h2>
      </div>

      {/* FORM */}

      <form className="manage-experience-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <input
          type="text"
          placeholder="Start Year"
          value={startYear}
          onChange={(e) => setStartYear(e.target.value)}
        />

        <input
          type="text"
          placeholder="End Year"
          value={endYear}
          onChange={(e) => setEndYear(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Experience</button>
      </form>

      {/* LIST */}

      <div className="manage-experience-container">
        {experiences.map((exp) => (
          <div className="manage-experience-card" key={exp._id}>
            <h3>{exp.position}</h3>

            <h4>{exp.company}</h4>

            <p>
              {exp.startYear} - {exp.endYear}
            </p>

            <p>{exp.description}</p>

            <button
              className="delete-experience-btn"
              onClick={() => handleDelete(exp._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ManageExperience;
