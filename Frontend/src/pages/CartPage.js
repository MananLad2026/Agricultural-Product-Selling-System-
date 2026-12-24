import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";
import "./CartPage.css";   // ✅ added CSS file

const CartPage = () => {
  const { cart, setCart, removeFromCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const updateStock = async (productId, qtyChange) => {
    try {
      await api.put(
        `/products/${productId}/stock`,
        { qtyChange },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error(err);
    }
  };

  const increment = async (item) => {
    const updatedCart = cart.map((p) =>
      p._id === item._id ? { ...p, qty: p.qty + 1 } : p
    );
    setCart(updatedCart);
    await updateStock(item._id, -1);
  };

  const decrement = async (item) => {
    if (item.qty > 1) {
      const updatedCart = cart.map((p) =>
        p._id === item._id ? { ...p, qty: p.qty - 1 } : p
      );
      setCart(updatedCart);
      await updateStock(item._id, +1);
    }
  };

  const removeItem = async (item) => {
    await updateStock(item._id, item.qty); // restore qty back
    removeFromCart(item._id);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart</h2>
        </div>
        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty. Start shopping now!</p>
              <Link to="/home" className="shop-btn">Explore Products</Link>
            </div>
          ) : (
            <>
                  <div className="cart-items">
                {cart.map((item) => (
                  <div key={item._id} className="cart-item">
                    {item.image ? (
                      <img
                        src={`http://localhost:5000${item.image}`}
                        alt={item.name}
                        className="cart-item-image"
                      />
                    ) : (
                      <div className="cart-item-placeholder">
                        <span className="placeholder-icon">📦</span>
                      </div>
                    )}
                    <div className="cart-item-details">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">
                        ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                      </div>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button className="quantity-btn" onClick={() => decrement(item)}>-</button>
                        <span className="quantity-display">{item.qty}</span>
                        <button className="quantity-btn" onClick={() => increment(item)}>+</button>
                      </div>
                      <button
                        onClick={() => removeItem(item)}
                        className="remove-btn"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total:</span>
                  <span>₹{total}</span>
                </div>
                <button className="checkout-btn" onClick={() => navigate("/checkout")}>
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
