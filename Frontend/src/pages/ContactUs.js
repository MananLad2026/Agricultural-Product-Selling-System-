import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Get existing messages
    const existingMessages =
      JSON.parse(localStorage.getItem("contactMessages")) || [];

    // ✅ Create new message object
    const newMessage = {
      ...formData,
      date: new Date().toLocaleString(),
    };

    // ✅ Save to localStorage
    localStorage.setItem(
      "contactMessages",
      JSON.stringify([...existingMessages, newMessage])
    );

    // ✅ Show success message
    setSuccessMessage("✅ Your message has been sent successfully! We'll get back to you soon.");

    // ✅ Clear form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    // Hide message after 5 seconds
    setTimeout(() => {
      setSuccessMessage("");
    }, 5000);
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "Phone Support",
      details: ["+91 93283 92749", "+91 97125 06501"],
      description: "Mon-Fri: 9AM-6PM IST"
    },
    {
      icon: "✉️",
      title: "Email Support",
      details: ["support@agrostores.com", "help@agrostores.com"],
      description: "We respond within 24 hours"
    },
    {
      icon: "📍",
      title: "Office Address",
      details: ["AgroStore", "Vadodara"],
      description: "Visit us for business inquiries"
    },
    {
      icon: "🕒",
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
      description: "Sunday: Closed"
    }
  ];

  const faqs = [
    
    {
      question: "How long does delivery take?",
      answer: "Standard delivery takes 2-3 business days. Express delivery (additional charges) takes 1 business day."
    },
    {
      question: "Are your products organic?",
      answer: "Yes! All our products are sourced directly from certified organic farms and verified for quality and freshness."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email and SMS. You can also track it in your account under 'My Orders'."
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact Us</h1>
            <p className="hero-subtitle">
              We're here to help! Get in touch with our team for any questions, support, or feedback.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support Available</span>
              </div>
              <div className="stat">
                <span className="stat-number">&lt;2hrs</span>
                <span className="stat-label">Average Response</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <h2>Get In Touch</h2>
          <p className="section-subtitle">Multiple ways to reach our friendly support team</p>
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="contact-detail">{detail}</p>
                ))}
                <p className="contact-description">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="Order Support">Order Support</option>
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Delivery Issue">Delivery Issue</option>
                      <option value="Return/Refund">Return/Refund</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Describe your question or issue in detail..."
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>

              {successMessage && (
                <div className="success-message">
                  {successMessage}
                </div>
              )}
            </div>

            {/* FAQ Section */}
            <div className="faq-container">
              <h2>Frequently Asked Questions</h2>
              <p>Find quick answers to common questions</p>

              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <h3 className="faq-question">{faq.question}</h3>
                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* CTA Section */}
      <section className="contact-cta">
        <div className="container">
          <h2>Need Immediate Help?</h2>
          <p>Call our support team directly for urgent assistance</p>
          <div className="cta-buttons">
            <a href="tel:+919328392749" className="cta-btn primary">
              📞 Call Support
            </a>
            <a href="mailto:support@agrostores.com" className="cta-btn secondary">
              ✉️ Email Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;