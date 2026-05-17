import Profile from "../models/ProfileModels.js";
import User from "../models/UserModels.js";

// creer un profile
export const createProfile = async (req, res) => {
  try {
    const newProfile = new Profile(req.body);
    const savedProfile = await newProfile.save();
    res
      .status(201)
      .json({ message: "Profil créé avec succès", profile: savedProfile });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du profil" });
  }
};

// recuperer tous les profils
export const getAllProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find();
    res.status(200).json(profiles);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des profils" });
  }
};

// recuperez un profil par son id 
export const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: "Profil non trouvé" });
    res.status(200).json(profile);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération du profil" });
  }
};
// mettre a jour un profile
export const updateProfile = async (req, res) => {
  try {
    const updatedProfile = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProfile)
      return res.status(404).json({ message: "Profil non trouvé" });
    res
      .status(200)
      .json({ message: "Profil mis à jour", profile: updatedProfile });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour du profil" });
  }
};
// supprimer un profile 
export const deleteProfile = async (req, res) => {
  try {
    const deletedProfile = await Profile.findByIdAndDelete(req.params.id);
    if (!deletedProfile)
      return res.status(404).json({ message: "Profil non trouvé" });
    res.status(200).json({ message: "Profil supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression du profil" });
  }
};

// récupérer le profil de l'utilisateur connecté
export const getMyProfile = async (req, res) => {
  try {

     console.log("ID utilisateur depuis middleware:", req.user.id);
    const profile = await Profile.findOne({ user: req.user.id });

    if (!profile)
      return res.status(404).json({ message: "Aucun profil trouvé" });

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération du profil" });
  }
};

export const getAdminProfile = async (req, res) => {
  try {
    // trouver utilisateur admin
    const adminUser = await User.findOne({ role: "admin" });

    if (!adminUser) {
      return res.status(404).json({
        message: "Admin introuvable",
      });
    }

    // récupérer son profil
    const profile = await Profile.findOne({
      user: adminUser._id,
    });

    if (!profile) {
      return res.status(404).json({
        message: "Profil admin introuvable",
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


