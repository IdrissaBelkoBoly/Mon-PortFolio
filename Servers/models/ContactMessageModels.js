import mongoose from "mongoose";

const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Nom de l'expéditeur
  email: { type: String, required: true }, // Email de contact
  subject: { type: String, required: false }, // Objet du message (optionnel)
  message: { type: String, required: true }, // Contenu du message
  createdAt: { type: Date, default: Date.now }, // Date d’envoi
});

const ContactMessage = mongoose.model("ContactMessage", ContactMessageSchema);
export default ContactMessage;
