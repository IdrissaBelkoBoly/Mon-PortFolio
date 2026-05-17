import bcrypt from "bcryptjs"; // Pour comparer les mots de passe
import jwt from "jsonwebtoken";
import User from "../models/UserModels.js";
import Profile from "../models/ProfileModels.js";

// création d'un utilisateur avec son profil
export const createUser = async (req, res) => {
  try {
    console.log("Body reçu:" , req.body);
    const { username, email, password } = req.body;

    // Vérifie si un utilisateur avec cet email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Un utilisateur avec cet email existe déjà." });
    }

    // Hash du mot de passe avant de sauvegarder
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'utilisateur
    const newUser = new User({ username, email, password: hashedPassword , role: email === "idrissabelkob@gmail.com" ? "admin" : "user" });
    await newUser.save();

    // Création automatique du profil lié à l'utilisateur
    const newProfile = new Profile({
      user: newUser._id,
      fullName: username,
      email,
      title: "Nouveau membre",
      bio: "Bienvenue sur mon profil !",
      profileImage: "",
    });
    await newProfile.save();

    res.status(201).json({
      message: "Utilisateur et profil créés avec succès",
      user: newUser,
      profile: newProfile,
    });
  } catch (error) {
    console.error("Erreur création utilisateur:", error);
    res
      .status(500)
      .json({ message: "Erreur serveur lors de la création de l'utilisateur" });
  }
};


//optenir tous les utilisateurs
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find(); // Récupérer tous les utilisateurs
    res.status(200).json({
      message: "Utilisateurs récupérés avec succès",
      users: users,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des utilisateurs:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// recuperer un utilisateur par son id
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({
      message: "Utilisateur trouvé avec succès",
      user: user,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération de l'utilisateur :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// modifier un utilisateur
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedUser = await User.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({
      message: "Utilisateur mis à jour avec succès",
      user: updatedUser,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour de l'utilisateur" });
  }
};

//supprimer un utilisateur
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression de l'utilisateur" });
  }
};

// connexion d'un utilisateur
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Mot de passe incorrect" });

    // Générer un token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    


    res.status(200).json({
      message: "Connexion réussie",
      user: { id: user._id, username: user.username , email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    console.error("Erreur lors de la connexion:" , error);
    res.status(500).json({ message: "Erreur lors de la connexion" });
  }
};
