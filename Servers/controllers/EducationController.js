import Education from "../models/EducationModels.js";

// ➕ Ajouter une formation
export const createEducation = async (req, res) => {
  try {
    const newEducation = new Education(req.body);
    const savedEducation = await newEducation.save();
    res.status(201).json(savedEducation);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'ajout de la formation" });
  }
};

// 🔁 Obtenir toutes les formations
export const getAllEducations = async (req, res) => {
  try {
    const educations = await Education.find();
    res.status(200).json(educations);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des formations" });
  }
};

// 📝 Mettre à jour une formation
export const updateEducation = async (req, res) => {
  try {
    const updated = await Education.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated)
      return res.status(404).json({ message: "Formation non trouvée" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};

// ❌ Supprimer une formation
export const deleteEducation = async (req, res) => {
  try {
    const deleted = await Education.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Formation non trouvée" });
    res.status(200).json({ message: "Formation supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
};
