/**
 * Middleware pour vérifier le rôle de l'utilisateur
 */
export const roleMiddleware = (roles) => {
  return (req, res, next) => {
    const userRole = req.user?.role; // Récupère le rôle de l'utilisateur depuis le JWT

    if (!roles.includes(userRole)) {
      return res.status(403).json({ message: "Accès interdit" });
    }

    next(); // Si l'utilisateur a le bon rôle, on passe au middleware suivant
  };
};
