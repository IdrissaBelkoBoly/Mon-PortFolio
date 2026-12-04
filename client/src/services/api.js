import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  "https://monportfolio-20dq64c3.back4.app/api";

const API = axios.create({
  baseURL: API_BASE_URL,
});

// AUTH
export const login = (data) => API.post("/user/login", data);
export const register = (data) => API.post("/user/register", data);

// PROFILE
export const getProfile = () => API.get("/profile/me");

/* ================= SKILLS ================= */

// GET ALL
export const getSkills = () => API.get("/skills");

// CREATE
export const createSkill = (data) => API.post("/skills", data);

// DELETE
export const deleteSkill = (id) => API.delete(`/skills/${id}`);

/* ================= PROJECTS ================= */

// GET ALL PROJECTS
export const getProjects = () => API.get("/projects");

// CREATE PROJECT
export const createProject = (data, token) =>
  API.post("/projects", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

// DELETE PROJECT
export const deleteProject = (id, token) =>
  API.delete(`/projects/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

/* ================= EXPERIENCE ================= */

// GET ALL EXPERIENCES
export const getExperiences = () => API.get("/experience");

// CREATE EXPERIENCE
export const createExperience = (data, token) =>
  API.post("/experience", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// DELETE EXPERIENCE
export const deleteExperience = (id, token) =>
  API.delete(`/experience/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

/* ================= EDUCATION ================= */

// GET ALL EDUCATIONS
export const getEducations = () => API.get("/education");

// CREATE EDUCATION
export const createEducation = (data, token) =>
  API.post("/education", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// DELETE EDUCATION
export const deleteEducation = (id, token) =>
  API.delete(`/education/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

/* ================= CONTACT ================= */

// SEND MESSAGE
export const sendMessage = (data) => API.post("/contact-message", data);

// GET ALL MESSAGES
export const getMessages = () => API.get("/contact-message");

// DELETE MESSAGE
export const deleteMessage = (id) => API.delete(`/contact-message/${id}`);

/* ================= PROFILE ================= */

// GET MY PROFILE
export const getMyProfile = (token) =>
  API.get("/profile/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// UPDATE PROFILE
export const updateProfile = (data, token) =>
  API.put("/profile/me", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

// GET ADMIN PROFILE
export const getAdminProfile = () => API.get("/profile/admin");

export default API;
