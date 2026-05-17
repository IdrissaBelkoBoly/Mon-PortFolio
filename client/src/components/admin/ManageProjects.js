import React, { useEffect, useState } from "react";

import { getProjects, createProject, deleteProject } from "../../services/api";

function AdminProjects() {
  /* ================= STATES ================= */

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [technologies, setTechnologies] = useState("");

  const [githubLink, setGithubLink] = useState("");

  const [liveDemo, setLiveDemo] = useState("");

  const [image, setImage] = useState(null);

  /* ================= FETCH ================= */

  const fetchProjects = async () => {
    try {
      const res = await getProjects();

      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  /* ================= CREATE ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);

      formData.append("description", description);

      formData.append("technologies", technologies);

      formData.append("githubLink", githubLink);

      formData.append("liveDemo", liveDemo);

      formData.append("projectImage", image);

      await createProject(formData, token);

      /* RESET */

      setTitle("");

      setDescription("");

      setTechnologies("");

      setGithubLink("");

      setLiveDemo("");

      setImage(null);

      fetchProjects();
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await deleteProject(id, token);

      fetchProjects();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="manage-projects">
      {/* HEADER */}

      <div className="manage-projects-header">
        <p className="manage-projects-subtitle">ADMIN PANEL</p>

        <h2 className="manage-projects-title">Manage Projects</h2>
      </div>

      {/* FORM */}

      <form className="manage-projects-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="React, Node.js, MongoDB"
          value={technologies}
          onChange={(e) => setTechnologies(e.target.value)}
        />

        <input
          type="text"
          placeholder="GitHub Link"
          value={githubLink}
          onChange={(e) => setGithubLink(e.target.value)}
        />

        <input
          type="text"
          placeholder="Live Demo Link"
          value={liveDemo}
          onChange={(e) => setLiveDemo(e.target.value)}
        />

        {/* IMAGE */}

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />

        <button type="submit">Add Project</button>
      </form>

      {/* PROJECTS */}

      <div className="manage-projects-container">
        {projects.map((project) => (
          <div className="manage-project-card" key={project._id}>
            {/* IMAGE */}

            {project.image && <img src={project.image} alt={project.title} />}

            {/* CONTENT */}

            <div className="manage-project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* TECHNOLOGIES */}

              <div className="manage-tech-list">
                {project.technologies?.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              {/* LINKS */}

              <div className="manage-project-links">
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}

                {project.liveDemo && (
                  <a href={project.liveDemo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                )}
              </div>

              {/* DELETE */}

              <button
                className="delete-project-btn"
                onClick={() => handleDelete(project._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdminProjects;
