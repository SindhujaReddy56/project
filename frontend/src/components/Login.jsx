import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
  
    if (!email || !password) {
      setError("Enter email and password");
      return;
    }
  
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );
  
      alert(res.data.message);
  
      // ✅ Store user info
      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("role", res.data.role); // ⭐ IMPORTANT
  
      // ✅ Redirect based on role
      if (res.data.role === "admin") {
        navigate("/admin-products"); // 👨‍💼 admin page
      } else {
        navigate("/glasses"); // 👤 user page
      }
  
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
     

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

            <p
              className="forgot-text"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </p>

            <button type="submit">Login</button>
          </form>

          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

          <p className="register-text span">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;