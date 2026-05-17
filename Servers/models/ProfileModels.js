import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // 🔗 Lien vers l'utilisateur
  fullName: { type: String, required: true },
  title: { type: String, required: true }, // Ex: Développeur Fullstack
  bio: { type: String, required: false }, // Une courte description
  email: { type: String, required: true }, // Contact
  isAdmin: { type: Boolean, default: false }, // ✅ type Boolean
  phone: { type: String, required: false }, // Facultatif
  location: { type: String, required: false },
  linkedin: { type: String, required: false },
  github: { type: String, required: false },
  cvLink: { type: String, required: false }, // URL de ton CV
  profileImage: { type: String, default: "" }, // URL d'image
  createdAt: { type: Date, default: Date.now },
});

const Profile = mongoose.model("Profile", ProfileSchema);
export default Profile;
