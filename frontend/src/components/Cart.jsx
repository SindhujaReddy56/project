import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";

function Cart() {

  const [items, setItems] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/cart/${userId}`
      );

      setItems(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/cart/${id}`
      );

      fetchCart();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="cart-container">

      <h1 className="cart-title">🛒 Your Cart</h1>

      {items.length === 0 && (
        <p className="empty-cart">No glasses in cart</p>
      )}

      <div className="cart-grid">

        {items.map((item) => (

          <div className="cart-card" key={item._id}>

            <img
              src={item.image}
              alt={item.name}
              className="cart-image"
            />

            <h3>{item.name}</h3>

            <button
              className="remove-btn"
              onClick={() => removeItem(item._id)}
            >
              Remove
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Cart;