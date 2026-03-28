import { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Enter your email");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      alert(res.data.message);

    } catch (err) {

      alert(err.response?.data?.message || "Error sending email");

    }
  };

  return (
    <>
      <Navbar />

      <div className="login-page">
        <div className="login-card">

          <h2>Forgot Password</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button type="submit">
              Send Reset Link
            </button>

          </form>

        </div>
      </div>
    </>
  );
}

export default ForgotPassword;