import Project from "../models/ProjectModels.js";

// 👉 Créer un nouveau projet
export const createProject = async (req, res) => {
  try {
    if (req.file) {
      req.body.image = `${req.protocol}://${req.get("host")}/uploads/${
        req.file.filename
      }`;
    }
    // 👉 Si "technologies" est une chaîne (venant du form), on la transforme en tableau
    if (req.body.technologies && typeof req.body.technologies === "string") {
      req.body.technologies = req.body.technologies
        .split(",")
        .map((t) => t.trim());
    }
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();
    res
      .status(201)
      .json({ message: "Projet créé avec succès", project: savedProject });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du projet" });
  }
};

// 👉 Obtenir tous les projets
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.status(200).json(projects);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des projets" });
  }
};

// 👉 Obtenir un projet par ID
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Projet non trouvé" });
    res.status(200).json(project);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération du projet" });
  }
};

// 👉 Mettre à jour un projet
export const updateProject = async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProject)
      return res.status(404).json({ message: "Projet non trouvé" });
    res
      .status(200)
      .json({ message: "Projet mis à jour", project: updatedProject });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour du projet" });
  }
};

// 👉 Supprimer un projet
export const deleteProject = async (req, res) => {
  try {
    const deletedProject = await Project.findByIdAndDelete(req.params.id);
    if (!deletedProject)
      return res.status(404).json({ message: "Projet non trouvé" });
    res.status(200).json({ message: "Projet supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression du projet" });
  }
};
