import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Hide Navbar if not logged in
  if (!user) return null;

  return (
    <nav className="navbar">
      {user.isAdmin ? (
        <>
          <Link to="/admin/products">Products</Link>
          <Link to="/admin/orders">Orders</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/messages">Messages</Link> {/* ✅ NEW */}
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          <span style={{ marginLeft: "1rem" }}>
            Hi, {user.name}
          </span>

          <button
            onClick={handleLogout}
            style={{ marginLeft: "1rem" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/home">Home</Link>
          <Link to="/cart">Cart ({cart.length})</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          <span style={{ marginLeft: "1rem" }}>
            Hi, {user.name}
          </span>

          <button
            onClick={handleLogout}
            style={{ marginLeft: "1rem" }}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;