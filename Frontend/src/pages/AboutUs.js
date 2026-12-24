import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

const teamMembers = [
  {
    name: "Akash",
    role: "Founder",
    contact: "9328390000",
    email: "akash@example.com",
    skills: ["Financial Manager"]
  },
  {
    name: "Manan",
    role: "co-founder",
    contact: "9712506000",
    email: "manan.lad@example.com",
    skills: ["Marketing Manager"]
  },
];

const stats = [
  { number: "10,000+", label: "Happy Customers" },
  { number: "500+", label: "Farm Partners" },
  { number: "50+", label: "Product Categories" },
  { number: "24/7", label: "Customer Support" }
];

const values = [
  {
    icon: "🌱",
    title: "Fresh & Organic",
    description: "We source directly from local farmers to ensure the freshest, most nutritious products reach your table."
  },
  {
    icon: "🤝",
    title: "Farmer Support",
    description: "We empower local farmers by providing fair prices and direct market access, supporting sustainable agriculture."
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Quick and reliable delivery service ensures your fresh produce arrives at peak quality."
  },
  {
    icon: "💚",
    title: "Sustainability",
    description: "Committed to eco-friendly practices and reducing our carbon footprint for a better future."
  }
];

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>About AgroStore</h1>
          <p className="hero-subtitle">
            Connecting farmers directly with consumers for fresher, fairer, and more sustainable food
          </p>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              At AgroStore, we believe in revolutionizing the way people access fresh, organic produce.
              By eliminating middlemen and connecting local farmers directly with consumers, we ensure
              fair prices for farmers and premium quality products for customers.
            </p>
            <div className="mission-highlights">
              <div className="highlight">
                <h3>🌾 Direct Farm Sourcing</h3>
                <p>Products sourced directly from verified local farms</p>
              </div>
              <div className="highlight">
                <h3>💰 Fair Farmer Compensation</h3>
                <p>Ensuring farmers receive fair prices for their hard work</p>
              </div>
              <div className="highlight">
                <h3>🍎 Premium Quality</h3>
                <p>Fresh, organic produce delivered at peak quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Why Choose AgroStore?</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <p className="section-subtitle">
            The passionate individuals behind AgroStore's vision
          </p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-content">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-skills">
                    {member.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                  <div className="team-contact">
                    <a href={`tel:${member.contact}`} className="contact-btn">
                      📞 Call {member.contact}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <h2>Our Story</h2>
            <div className="story-grid">
              <div className="story-text">
                <p>
                  Founded in 2024, AgroStore began as a simple idea: to create a fairer food system
                  where farmers get the recognition and compensation they deserve, and consumers get
                  access to the freshest, most nutritious produce available.
                </p>
                <p>
                  What started as a small platform connecting local farmers with nearby consumers has
                  grown into a trusted marketplace serving thousands of customers across the region.
                  Our commitment to quality, sustainability, and community support remains at the
                  heart of everything we do.
                </p>
                <p>
                  Today, we're proud to work with over 500 local farmers and provide fresh, organic
                  produce to families who care about where their food comes from and how it's grown.
                </p>
              </div>
              <div className="story-image">
                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80" alt="Farm story" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <h2>Ready to Experience Fresh?</h2>
          <p>Join thousands of satisfied customers who trust AgroStore for their daily produce needs.</p>
          <Link to="/home" className="cta-btn">Start Shopping</Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;