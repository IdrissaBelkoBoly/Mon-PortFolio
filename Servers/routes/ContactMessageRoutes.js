import express from "express";
const router = express.Router();

import {
  createMessage,
  getAllMessages,
  getMessageById,
  deleteMessage,
} from "../controllers/ContactMessageController.js";

// ✉️ Envoyer un message de contact
router.post("/", createMessage);

// 📬 Récupérer tous les messages
router.get("/", getAllMessages);

// 🔍 Récupérer un message par ID
router.get("/:id", getMessageById);

// ❌ Supprimer un message
router.delete("/:id", deleteMessage);

export default router;
