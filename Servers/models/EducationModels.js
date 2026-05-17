import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema({
  school: { type: String, required: true }, // Nom de l'école
  degree: { type: String, required: true }, // Diplôme ou formation
  field: { type: String, required: false }, // Spécialité ou filière
  startYear: { type: String, required: false }, // Année de début
  endYear: { type: String, required: false }, // Année de fin
  description: { type: String, required: false }, // Détails ou activités
});

const Education = mongoose.model("Education", EducationSchema);
export default Education;
