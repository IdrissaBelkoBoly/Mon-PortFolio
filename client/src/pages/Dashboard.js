import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ManageSkills from "../components/admin/ManageSkills";
import ManageProjects from "../components/admin/ManageProjects";
import ManageEducation from "../components/admin/ManageEducation";
import ManageExperience from "../components/admin/ManageExperience";
import ManageContact from "../components/admin/ManageContact";
import ManageProfile from "../components/admin/ManageProfile";

function Dashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("profile");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");

    navigate("/");
  };

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}

      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">IBB ADMIN</div>

        <ul>
          <li onClick={() => setActiveSection("profile")}>Profile</li>

          <li onClick={() => setActiveSection("skills")}>Skills</li>

          <li onClick={() => setActiveSection("projects")}>Projects</li>

          <li onClick={() => setActiveSection("education")}>Education</li>

          <li onClick={() => setActiveSection("experience")}>Experience</li>

          <li onClick={() => setActiveSection("contact")}>Contact</li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* CONTENT */}

      <main className="dashboard-main">
        {activeSection === "profile" && <ManageProfile />}

        {activeSection === "skills" && <ManageSkills />}

        {activeSection === "projects" && <ManageProjects />}

        {activeSection === "education" && <ManageEducation />}

        {activeSection === "experience" && <ManageExperience />}

        {activeSection === "contact" && <ManageContact />}
      </main>
    </div>
  );
}

export default Dashboard;
