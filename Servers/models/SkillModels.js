import mongoose from "mongoose";

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Nom de la compétence (ex: React, Node.js)
  level: { type: String, required: false }, // Niveau (ex: Débutant, Intermédiaire, Avancé)
  icon: { type: String, required: false }, // URL ou icône (optionnel)
});

const Skill = mongoose.model("Skill", SkillSchema);
export default Skill;