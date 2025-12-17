import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and Description */}
        <div className="footer-section brand">
          <img src="/logo.png" alt="Logo" className="footer-logo" />
          <p className="footer-text">
            Marking System helps teachers create and manage quizzes while students learn interactively.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/quiz">Quizzes</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@markingsystem.com</p>
          <p>Phone: +250 788 123 456</p>
          <p>Kigali, Rwanda</p>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">📘</a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">🐦</a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">📸</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">💼</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Marking System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
