import express from "express";
const router = express.Router();

// Importation des middlewares
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { createUserSchema } from '../validations/userValidation.js'; // ✅ Ajouté ici



import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
} from "../controllers/UserController.js";

// 🔐 Connexion
router.post("/login", loginUser);
router.post("/register" , createUser);

// ➕ Création utilisateur
router.post("/", createUser);

// ⭐ NOUVELLE ROUTE : Obtenir le profil de l'utilisateur connecté
// IMPORTANT : Elle doit être AVANT router.get("/:id")
router.get("/profile", authMiddleware, (req, res) => {
    // Si ton authMiddleware ajoute l'utilisateur à req.user
    res.json(req.user); 
});

// 🔁 Obtenir tous les utilisateurs
router.get("/", getAllUsers);

// 🔍 Obtenir un utilisateur par ID
router.get("/:id", getUserById);

// 📝 Mettre à jour un utilisateur
router.put("/:id", updateUser); // ⚠️ Ici on utilise PUT avec un ID

// ❌ Supprimer un utilisateur
router.delete("/:id", deleteUser);

// Exemple d'utilisation des middlewares pour une route POST
// Cette route nécessite que l'utilisateur soit authentifié et ait le rôle "admin", et que la requête soit valide

router.post('/create', 
  authMiddleware,                          // Middleware d'authentification
  roleMiddleware(['admin']),               // Middleware de rôle (par exemple, admin)
  validateRequest(createUserSchema),      // Middleware de validation de la requête
  createUser                               // Le contrôleur qui crée l'utilisateur
);

export default router;
