// les importations 
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/PFdb.js';

// configurations
dotenv.config();
const app = express();
const PORT = process.env.PORT||5000;

// les middlewares 

app.use(cors());
app.use(express.json());


// connexion à la base de données 

connectDB();




// les routes  
import UserRoutes from './routes/UserRoutes.js';
import ProfileRoutes from './routes/ProfileRoutes.js'
import ProjectRoutes from "./routes/ProjectRoutes.js";
import SkillRoutes from "./routes/SkillRoutes.js";
import EducationRoutes from "./routes/EducationRoutes.js";
import ExperienceRoutes from "./routes/ExperienceRoutes.js";
import ContactMessageRoutes from "./routes/ContactMessageRoutes.js";
import { errorMiddleware } from './middleware/errorMiddleware.js'; // Ton middleware d'erreur


app.use("/api/user", UserRoutes);
app.use("/api/profile", ProfileRoutes);
app.use("/api/projects", ProjectRoutes);
app.use("/api/skills", SkillRoutes);
app.use("/api/education", EducationRoutes);
app.use("/api/experience", ExperienceRoutes);
app.use("/api/contact-message", ContactMessageRoutes);
app.use("/uploads" , express.static("uploads"));
// Middleware d'erreur (doit être en dernier)
app.use(errorMiddleware);


// Si aucune des routes ne correspond, renvoyer une erreur 404
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});







// Lancement du serveur
const HOST = "0.0.0.0"
if(!process.env.VERCEL) {
  app.listen(PORT, HOST , () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  });
}

export default app;
