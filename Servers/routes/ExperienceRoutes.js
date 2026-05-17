import express from "express";
import {
  createExperience,
  getAllExperiences,
  updateExperience,
  deleteExperience,
} from "../controllers/ExperienceController.js";
import { adminMiddleware, authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",authMiddleware, adminMiddleware, createExperience);
router.get("/", getAllExperiences);
router.put("/:id",authMiddleware, adminMiddleware, updateExperience);
router.delete("/:id",authMiddleware, adminMiddleware, deleteExperience);

export default router;
