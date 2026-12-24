import React from "react";
import { Link } from "react-router-dom";
import "./WelcomePage.css";

const WelcomePage = () => {
  return (
    <div className="hero-container">
      <nav className="hero-navbar">
        <span className="hero-logo">🌾 AgroStore</span>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
      <div className="hero-content">
        <h1>Premium Farm Products</h1>
        <h2>For Every Need</h2>
        <p>Organic fruits, vegetables, grains, fertilizers, and agri products direct from local farmers. Discover quality, sustainability, and freshness delivered to your doorstep.</p>
        <Link to="/home">
          <button className="hero-explore-btn">Explore Products →</button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomePage;
