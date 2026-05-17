import jwt from "jsonwebtoken";

/**
 * Middleware pour vérifier si l'utilisateur est authentifié
 */
export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Récupère le token dans le header

  if (!token) {
    return res.status(401).json({ message: "Accès non autorisé" });
  }

  try {
    // Vérifie le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user =  {id: decoded.id, role: decoded.role }; // Ajoute les infos de l'utilisateur décodé à la requête
    next(); // Passe au middleware suivant
  } catch (error) {
    return res.status(401).json({ message: "Token invalide" });
  }
};

/**
 * Middleware réservé à l'administrateur
 */
export const adminMiddleware = (req, res, next) => {
  if (req.user?.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Accès réservé à l'administrateur" });
  }
};
