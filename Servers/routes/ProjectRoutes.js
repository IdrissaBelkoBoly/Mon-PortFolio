import express from "express";
import { upload } from "../middleware/uploadMiddleware.js"
const router = express.Router();

import {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/ProjectController.js";
import { adminMiddleware, authMiddleware } from "../middleware/authMiddleware.js";

// ➕ Créer un projet
router.post("/",authMiddleware, adminMiddleware, upload.single("projectImage") , createProject);

// 🔁 Obtenir tous les projets
router.get("/", getAllProjects);

// 🔍 Obtenir un projet par ID
router.get("/:id", getProjectById);

// 📝 Mettre à jour un projet
router.put("/:id",authMiddleware,adminMiddleware, upload.single("projectImage"), updateProject);

// ❌ Supprimer un projet
router.delete("/:id",authMiddleware, adminMiddleware, deleteProject);

export default router;
