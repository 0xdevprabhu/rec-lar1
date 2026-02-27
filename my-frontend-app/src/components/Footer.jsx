import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Brand Logo & Description */}
        <div className="footer-brand">
          <h2>
            Vibe<span>Stack.</span>
          </h2>
          <p>
            Empowering developers to build faster, scale better, and vibe
            harder. Your ultimate full-stack journey starts right here.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/login">Log In</Link>
            </li>
          </ul>
        </div>

        {/* Resources (Dummy Links for UI look) */}
        <div className="footer-links">
          <h3>Resources</h3>
          <ul>
            <li>
              <a href="#docs">Documentation</a>
            </li>
            <li>
              <a href="#api">API Reference</a>
            </li>
            <li>
              <a href="#community">Community</a>
            </li>
          </ul>
        </div>

        {/* Social/Connect (Dummy Links for UI look) */}
        <div className="footer-links">
          <h3>Connect</h3>
          <ul>
            <li>
              <a href="#twitter">Twitter / X</a>
            </li>
            <li>
              <a href="#github">GitHub</a>
            </li>
            <li>
              <a href="#discord">Discord</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} VibeStack Inc. All rights reserved.
        </p>
        <p style={{ color: "#64748b" }}>
          Built with React, Laravel & 🎸 by a Vibe Coder.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
