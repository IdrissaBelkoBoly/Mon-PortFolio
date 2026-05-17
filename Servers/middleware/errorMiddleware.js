/**
 * Middleware pour gérer les erreurs globales
 */
export const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack); // Log de l'erreur pour le débogage
  res.status(500).json({ message: "Quelque chose s'est mal passé" });
};
