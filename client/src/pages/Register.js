import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

// 1. Définition de la fonction de force en dehors du composant
const getPasswordStrength = (password) => {
  if (!password) return { label: "", color: "transparent", width: "0%" };
  if (password.length < 6)
    return { label: "Faible", color: "#ef4444", width: "33%" };
  if (password.length < 10)
    return { label: "Moyen", color: "#f59e0b", width: "66%" };
  return { label: "Fort", color: "#10b981", width: "100%" };
};

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Utilisation de la fonction définie plus haut
  const strength = getPasswordStrength(formData.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/user/register", formData);
      setMessage("Compte créé avec succès ! Redirection...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Créer un compte Admin</h2>
        {message && <p className="info-msg">{message}</p>}

        {/* Champ Nom d'utilisateur */}
        <div className="form-group">
          <label>Nom d'utilisateur</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            required
          />
        </div>

        {/* Champ Email */}
        <div className="form-group">
          <label>Email Professionnel</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>

        {/* Champ Mot de passe avec bouton Show/Hide */}
        <div className="form-group">
          <label>Mot de passe</label>
          <div className="password-input-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Masquer" : "Afficher"}
            </button>
          </div>

          {/* Barre de force du mot de passe dynamique */}
          {formData.password && (
            <div className="strength-meter">
              <div
                className="strength-bar"
                style={{
                  width: strength.width,
                  backgroundColor: strength.color,
                  height: "5px",
                  borderRadius: "10px",
                  transition: "all 0.3s ease",
                  marginTop: "8px",
                }}
              ></div>
              <span style={{ color: strength.color, fontSize: "12px" }}>
                Force : {strength.label}
              </span>
            </div>
          )}
        </div>

        <button type="submit" className="login-btn">
          S'inscrire
        </button>

        <p className="auth-switch">
          Vous avez déjà un compte ?
          <span onClick={() => navigate("/login")}>Se connecter</span>
        </p>
        
      </form>
    </div>
  );
};

export default Register;
