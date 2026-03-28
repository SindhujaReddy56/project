import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Glasses.css";

function Glasses() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [glasses, setGlasses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setGlasses(data))
      .catch((err) => console.error(err));
  }, []);

  const handleTryOn = (glass) => navigate("/tryon", { state: glass });
  const goToCart = () => navigate("/cart");

  const addToCart = async (glass) => {
    try {
      const response = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, name: glass.name, image: glass.image }),
      });
      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  return (
    <div className="glasses-page">

      {/* Top Bar */}
      <div className="glasses-topbar">
        <h1 className="glasses-heading">
          Choose Your <span>Glasses</span>
        </h1>
        <button className="cart-link-btn" onClick={goToCart}>
          🛒 Cart
        </button>
      </div>

      {/* Glasses Grid */}
      <div className="glasses-grid">
        {glasses.map((glass) => (
          <div key={glass._id} className="glass-card">
            <img src={glass.image} alt={glass.name} className="glass-img" />
            <h3 className="glass-name">{glass.name}</h3>
            <p className="glass-price">₹{glass.price}</p>
            <div className="glass-actions">
              <button className="tryon-btn" onClick={() => handleTryOn(glass)}>
                Try On
              </button>
              <button className="addcart-btn" onClick={() => addToCart(glass)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Glasses;