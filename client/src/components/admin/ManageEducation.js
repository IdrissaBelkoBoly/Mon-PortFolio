import React, { useEffect, useState } from "react";

import {
  getEducations,
  createEducation,
  deleteEducation,
} from "../../services/api";

function ManageEducation() {
  /* STATES */

  const [educations, setEducations] = useState([]);

  const [school, setSchool] = useState("");

  const [degree, setDegree] = useState("");

  const [field, setField] = useState("");

  const [startYear, setStartYear] = useState("");

  const [endYear, setEndYear] = useState("");

  const [description, setDescription] = useState("");

  /* FETCH */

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

  /* CREATE */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await createEducation(
        {
          school,
          degree,
          field,
          startYear,
          endYear,
          description,
        },
        token,
      );

      setSchool("");

      setDegree("");

      setField("");

      setStartYear("");

      setEndYear("");

      setDescription("");

      fetchEducations();
    } catch (error) {
      console.log(error);
    }
  };

  /* DELETE */

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await deleteEducation(id, token);

      fetchEducations();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-education-section">
      {/* HEADER */}

      <div className="manage-education-header">
        <p className="manage-education-subtitle">ADMIN PANEL</p>

        <h2 className="manage-education-title">Manage Education</h2>
      </div>

      {/* FORM */}

      <form className="manage-education-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="School"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
        />

        <input
          type="text"
          placeholder="Degree"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
        />

        <input
          type="text"
          placeholder="Field"
          value={field}
          onChange={(e) => setField(e.target.value)}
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

        <button type="submit">Add Education</button>
      </form>

      {/* LIST */}

      <div className="manage-education-container">
        {educations.map((edu) => (
          <div className="manage-education-card" key={edu._id}>
            <h3>{edu.degree}</h3>

            <h4>{edu.school}</h4>

            <p>{edu.field}</p>

            <p>
              {edu.startYear} - {edu.endYear}
            </p>

            <p>{edu.description}</p>

            <button
              className="delete-education-btn"
              onClick={() => handleDelete(edu._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ManageEducation;
