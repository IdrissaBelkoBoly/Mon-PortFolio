import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Titre du projet
  description: { type: String, required: true }, // Description détaillée
  technologies: { type: [String], required: true }, // Liste des technos utilisées
  githubLink: { type: String, required: false }, // Lien vers le repo GitHub
  liveDemo: { type: String, required: false }, // Lien vers le site en ligne
  image: { type: String, required: false }, // Capture d’écran du projet
  createdAt: { type: Date, default: Date.now }, // Date d’ajout du projet
});

const Project = mongoose.model("Project", ProjectSchema);
export default Project;
