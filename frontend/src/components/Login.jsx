import { useState } from "react";
import "./Login.css";
import Navbar from "./Navbar";


function Login({ onLogin, onRegisterClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    } else {
      alert("Enter email and password");
    }
  };

  return (
    <>
    <Navbar />
    <div className="login-page">
      <div className="login-card">
        

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p className="register-text span">
          Don’t have an account?{" "}
          <span onClick={onRegisterClick}>Register</span>
        </p>
      </div>
    </div>
    </>
  );
}

export default Login;
