import React, { useState } from "react";
import "./Register.css";
import Navbar from "./Navbar";


function Register({ onLoginClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    alert("Account created. Please login.");
    onLoginClick(); // go back to login
  };

  return (
    <>
    <Navbar />
    <div className="register-page">
      <div className="register-card">
        <h1 className="brand">👓 FitFrame</h1>
        <p className="subtitle">Create your account</p>

        <h2>Register</h2>

        <form onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <p className="switch">
          Already have an account?{" "}
          <span onClick={onLoginClick}>Login</span>
        </p>
      </div>
    </div>
    </>
  );
}

export default Register;
