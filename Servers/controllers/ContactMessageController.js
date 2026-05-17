import ContactMessage from "../models/ContactMessageModels.js";

// 👉 Créer un message de contact
export const createMessage = async (req, res) => {
  try {
    const newMessage = new ContactMessage(req.body);
    const savedMessage = await newMessage.save();
    res
      .status(201)
      .json({ message: "Message envoyé avec succès", data: savedMessage });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'envoi du message" });
  }
};

// 👉 Récupérer tous les messages
export const getAllMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des messages" });
  }
};

// 👉 Récupérer un message par ID
export const getMessageById = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message)
      return res.status(404).json({ message: "Message non trouvé" });
    res.status(200).json(message);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération du message" });
  }
};

// 👉 Supprimer un message
export const deleteMessage = async (req, res) => {
  try {
    const deletedMessage = await ContactMessage.findByIdAndDelete(
      req.params.id
    );
    if (!deletedMessage)
      return res.status(404).json({ message: "Message non trouvé" });
    res.status(200).json({ message: "Message supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression du message" });
  }
};
