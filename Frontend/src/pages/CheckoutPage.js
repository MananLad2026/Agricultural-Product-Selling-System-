import React, { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { cart, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const [method, setMethod] = useState("cash");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!phone || !address) {
      setError("Please fill all details.");
      return;
    }

    try {
      const orderItems = cart.map((c) => ({
        product: c._id,
        name: c.name,
        qty: c.qty,
        price: c.price,
        image: c.image,
      }));

      const res = await api.post(
        "/orders",
        {
          orderItems,
          shippingAddress: {
            name: "Customer",
            phone,
            addressLine: address,
          },
          paymentMethod: method,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Success Message
      setError("");
      setMessage("🎉 Your order is successful!");

      clearCart();

      // Auto redirect after 2 seconds
      setTimeout(() => {
        navigate("/orders");
      }, 2000);

    } catch (err) {
      setError("❌ Order failed. Please try again.");
      setMessage("");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {/* ✅ SUCCESS MESSAGE */}
      {message && <div className="success-message">{message}</div>}

      {/* ❌ ERROR MESSAGE */}
      {error && <div className="error-message">{error}</div>}

      <label>Phone:</label>
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <label>Address:</label>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <label>Payment:</label>
      <select
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option value="cash">Cash</option>
        <option value="upi">UPI</option>
      </select>

      <button onClick={placeOrder} style={{ marginTop: "1rem" }}>
        Place Order
      </button>
    </div>
  );
};

export default CheckoutPage;