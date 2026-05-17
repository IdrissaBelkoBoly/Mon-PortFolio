import express from "express";
const router = express.Router();

import {
  createEducation,
  getAllEducations,
  updateEducation,
  deleteEducation,
} from "../controllers/EducationController.js";
import { adminMiddleware, authMiddleware } from "../middleware/authMiddleware.js";

router.post("/",authMiddleware, adminMiddleware, createEducation);
router.get("/", getAllEducations);
router.put("/:id",authMiddleware, adminMiddleware, updateEducation);
router.delete("/:id",authMiddleware, adminMiddleware, deleteEducation);

export default router;
