import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";

import Login from "./pages/Login"

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {

  const token = localStorage.getItem("token");

  const role = localStorage.getItem("userRole");

  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}

        <Route path="/" element={<Home />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* REGISTER */}

        <Route path="/register" element={<Register />} />

        {/* DASHBOARD */}

        <Route
          path="/admin/dashboard"
          element={
            token && role === "admin" ? <Dashboard /> : <Navigate to="/login" />
          }
        />
        {/* REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
