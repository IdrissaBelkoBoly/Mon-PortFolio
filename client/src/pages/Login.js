import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/user/login", formData);

      // Stockage des infos importantes
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userRole", res.data.user.role);
      localStorage.setItem("userName", res.data.user.username);

      // Redirection intelligente
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/"); // Retour à l'accueil pour les simples visiteurs
      }
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Connexion Portfolio</h2>
        {error && <p className="error-msg">{error}</p>}

        <div className="form-group">
          <label>Email Professionnel</label>
          <input name="email" type="email" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Mot de passe</label>
          <input
            name="password"
            type="password"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="login-btn">
          Accéder au Dashboard
        </button>

        <p className="auth-switch">
          Vous n'avez pas de compte ?
          <span onClick={() => navigate("/register")}>S'inscrire</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
