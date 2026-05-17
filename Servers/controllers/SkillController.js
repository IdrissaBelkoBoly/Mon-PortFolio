import Skill from "../models/SkillModels.js";

// 👉 Créer une catégorie de compétences
export const createSkill = async (req, res) => {
  try {
    const newSkill = new Skill(req.body);
    const savedSkill = await newSkill.save();
    res
      .status(201)
      .json({ message: "Compétence ajoutée avec succès", skill: savedSkill });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de l'ajout de la compétence" });
  }
};

// 👉 Obtenir toutes les compétences
export const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find();
    res.status(200).json(skills);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des compétences" });
  }
};

// 👉 Obtenir une catégorie de compétences par ID
export const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill)
      return res.status(404).json({ message: "Compétence non trouvée" });
    res.status(200).json(skill);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération de la compétence" });
  }
};

// 👉 Mettre à jour une catégorie de compétences
export const updateSkill = async (req, res) => {
  try {
    const updatedSkill = await Skill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedSkill)
      return res.status(404).json({ message: "Compétence non trouvée" });
    res
      .status(200)
      .json({ message: "Compétence mise à jour", skill: updatedSkill });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour de la compétence" });
  }
};

// 👉 Supprimer une catégorie de compétences
export const deleteSkill = async (req, res) => {
  try {
    const deletedSkill = await Skill.findByIdAndDelete(req.params.id);
    if (!deletedSkill)
      return res.status(404).json({ message: "Compétence non trouvée" });
    res.status(200).json({ message: "Compétence supprimée avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression de la compétence" });
  }
};
