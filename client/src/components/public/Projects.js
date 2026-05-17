import React, { useEffect, useState } from "react";

import { getProjects } from "../../services/api";

function PublicProjects() {
  const [projects, setProjects] = useState([]);

  /* ================= FETCH PROJECTS ================= */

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

  return (
    <section className="projects-section" id="projects">
      {/* HEADER */}

      <div className="projects-header">
        <p className="projects-subtitle">MY WORK</p>

        <h2 className="projects-title">Recent Projects</h2>
      </div>

      {/* PROJECTS */}

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project._id}>
            {/* IMAGE */}

            {project.image && <img src={project.image} alt={project.title} />}

            {/* CONTENT */}

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* TECHNOLOGIES */}

              <div className="tech-list">
                {project.technologies?.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              {/* LINKS */}

              <div className="project-links">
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PublicProjects;
