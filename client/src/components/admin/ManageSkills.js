import React, { useEffect, useState } from "react";

import { getSkills, createSkill, deleteSkill } from "../../services/api";

function ManageSkills() {
  const [skills, setSkills] = useState([]);

  const [name, setName] = useState("");

  const [level, setLevel] = useState("");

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

  /* ================= ADD ================= */

  const handleAddSkill = async (e) => {
    e.preventDefault();

    try {
      await createSkill({
        name,
        level,
      });

      setName("");

      setLevel("");

      fetchSkills();
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    try {
      await deleteSkill(id);

      fetchSkills();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-skills-section">
      {/* HEADER */}

      <div className="skills-header">
        <p className="skills-subtitle">ADMIN PANEL</p>

        <h2 className="skills-title">Manage Skills</h2>
      </div>

      {/* FORM */}

      <form className="skills-form" onSubmit={handleAddSkill}>
        <input
          type="text"
          placeholder="Skill Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />

        <button type="submit">Add Skill</button>
      </form>

      {/* LIST */}

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill._id}>
            <h3>{skill.name}</h3>

            <p>{skill.level}</p>

            <button
              className="delete-btn"
              onClick={() => handleDelete(skill._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ManageSkills;
