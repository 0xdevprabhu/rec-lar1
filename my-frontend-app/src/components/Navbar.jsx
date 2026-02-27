import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // எந்த பேஜ்ல இருக்கோம்னு தெரிஞ்சுக்க

  // auth_token இருக்கான்னு செக் பண்றோம்
  const token = localStorage.getItem("auth_token");

  // பேஜ் மாறும்போது மொபைல் மெனுவை ஆட்டோமேட்டிக்கா க்ளோஸ் பண்ண
  useEffect(() => {
    setIsMobile(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    navigate("/login");
  };

  return (
    <nav className="navbar-container">
      {/* Logo */}
      <div className="nav-logo" onClick={() => navigate("/")}>
        <h2>
          Vibe<span>Stack.</span>
        </h2>
      </div>

      {/* Mobile Hamburger Icon */}
      <button className="mobile-toggle" onClick={() => setIsMobile(!isMobile)}>
        {isMobile ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <ul className={isMobile ? "nav-links active" : "nav-links"}>
        <li>
          <Link to="/" className="nav-item">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="nav-item">
            About
          </Link>
        </li>
        <li>
          <Link to="/contact" className="nav-item">
            Contact
          </Link>
        </li>

        {/* User Logged Out (No Token) */}
        {!token ? (
          <>
            <li>
              <Link to="/login" className="nav-item nav-btn-outline">
                Log in
              </Link>
            </li>
            <li>
              <Link to="/register" className="nav-item nav-btn-primary">
                Sign up free
              </Link>
            </li>
          </>
        ) : (
          /* User Logged In (Has Token) */
          <>
            <li>
              <Link to="/dashboard" className="nav-item">
                Dashboard
              </Link>
            </li>
            <li>
              <button
                className="nav-item nav-btn-danger"
                style={{
                  border: "none",
                  cursor: "pointer",
                  width: isMobile ? "100%" : "auto",
                }}
                onClick={handleLogout}
              >
                Log out
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
