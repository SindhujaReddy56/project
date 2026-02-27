import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="overlay">
        <h1>Welcome to FitFrame</h1>
        <p>Try on stylish glasses virtually!</p>
        <button onClick={() => navigate("/login")} className="start-btn">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Landing;