import multer from "multer";
import path from "path";
import fs from "fs";

// Vérifie si le dossier "uploads" existe, sinon le crée automatiquement
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 Dossier 'uploads' créé automatiquement");
}

// Configuration du stockage avec multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Dossier où stocker les fichiers
  },
  filename: (req, file, cb) => {
    // Nom unique pour chaque image
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Optionnel : filtre pour accepter seulement les images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Seules les images sont autorisées !"), false);
  }
};

export const upload = multer({ storage, fileFilter });
