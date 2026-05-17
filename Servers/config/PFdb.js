import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Utilisation de la variable d'environnement MONGO_URI
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connecté");
  } catch (err) {
    console.error("❌ Erreur MongoDB :", err);
  }
};

export default connectDB;
