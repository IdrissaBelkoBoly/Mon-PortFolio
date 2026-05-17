import Experience from "../models/ExperienceModels.js";

// ➕ Ajouter une expérience
export const createExperience = async (req, res) => {
  try {
    const newExp = new Experience(req.body);
    const savedExp = await newExp.save();
    res.status(201).json(savedExp);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'ajout de l'expérience" });
  }
};

// 🔁 Obtenir toutes les expériences
export const getAllExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find();
    res.status(200).json(experiences);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des expériences" });
  }
};

// 📝 Mettre à jour une expérience
export const updateExperience = async (req, res) => {
  try {
    const updated = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated)
      return res.status(404).json({ message: "Expérience non trouvée" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};

// ❌ Supprimer une expérience
export const deleteExperience = async (req, res) => {
  try {
    const deleted = await Experience.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Expérience non trouvée" });
    res.status(200).json({ message: "Expérience supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
};
