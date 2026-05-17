import express from "express";
import {adminMiddleware, authMiddleware} from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import Profile from "../models/ProfileModels.js";

const router = express.Router();

import {
  createProfile,
  getAllProfiles,
  getProfileById,
  updateProfile,
  deleteProfile,
  getMyProfile,
  getAdminProfile,
} from "../controllers/ProfileController.js";

// ➕ Créer un profil
router.post("/",authMiddleware,adminMiddleware, createProfile);

// 🔁 Récupérer tous les profils
router.get("/", getAllProfiles);

// 🔥 Récupérer le profil de l'utilisateur connecté
router.get("/me", authMiddleware, getMyProfile);


// ✅ 🔥 Récupérer le profil de l'utilisateur connecté (mettre avant /:id)
router.put(
  "/me",
  authMiddleware, adminMiddleware,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      // Vérifie que l'utilisateur est bien connecté
      if (!req.user || !req.user.id) {
        return res.status(401).json({ message: "Utilisateur non authentifié" });
      }

      // On copie les données du formulaire
      const formData = { ...req.body };
      console.log("📸 Fichier reçu :", req.file);

      // Si un fichier image a été uploadé
      if (req.file) {
        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
          req.file.filename
        }`; formData.profileImage = imageUrl;
      }

      // Recherche du profil de l'utilisateur et mise à jour
      const updatedProfile = await Profile.findOneAndUpdate(
        { user: req.user.id },
        formData,
        { new: true, runValidators: true } // runValidators s'assure que les champs required sont respectés
      );

      if (!updatedProfile) {
        return res.status(404).json({ message: "Profil non trouvé" });
      }

      res.status(200).json({ profile: updatedProfile });
    } catch (err) {
      console.error("Erreur serveur :", err);
      res.status(500).json({
        message: "Erreur lors de la mise à jour du profil",
        error: err.message, // renvoie le message de l'erreur pour debug
      });
    }
  }
);

router.get("/admin", getAdminProfile); // <-- cette route doit exister


// 🔍 Récupérer un profil par ID
router.get("/:id", getProfileById);

// 📝 Mettre à jour un profil
router.put("/:id",authMiddleware,adminMiddleware, updateProfile);

// ❌ Supprimer un profil
router.delete("/:id",authMiddleware,adminMiddleware, deleteProfile);
export default router;
