import express from "express";
const router = express.Router();

import {
  createSkill,
  getAllSkills,
  getSkillById,
  updateSkill,
  deleteSkill,
} from "../controllers/SkillController.js";

// ➕ Ajouter une compétence
router.post("/", createSkill);

// 🔁 Obtenir toutes les compétences
router.get("/", getAllSkills);

// 🔍 Obtenir une compétence par ID
router.get("/:id", getSkillById);

// 📝 Mettre à jour une compétence
router.put("/:id", updateSkill);

// ❌ Supprimer une compétence
router.delete("/:id", deleteSkill);

export default router;
