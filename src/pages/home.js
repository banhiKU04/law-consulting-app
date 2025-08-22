import React from "react";
import gavelBg from "../images/gavel.jpg";
import "./Home.css";
import { Link } from "react-router-dom";
import { FaHome, FaInfoCircle, FaServicestack, FaPhone } from "react-icons/fa";

function Home() {
  return (
    <div
      className="home-container"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.6), 
          rgba(0,0,0,0.6)
        ), url(${gavelBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      {/* ✅ Navbar */}
      <nav className="navbar">
        <h1 className="logo">🦅 AERIES</h1>
<ul className="nav-links">
  <li><Link to="/"><FaHome className="nav-icon" /> Home</Link></li>
  <li><Link to="/about"><FaInfoCircle className="nav-icon" /> About</Link></li>
  <li><Link to="/service"><FaServicestack className="nav-icon" /> Services</Link></li>
  <li><Link to="/contact"><FaPhone className="nav-icon" /> Contact</Link></li>
</ul>

      </nav>

      {/* ✅ Hero Section */}
      <div className="hero">
        <h2>Law Consulting Made Easy</h2>
        <p>
          Find laws, consult lawyers, and book appointments — all in one place.
        </p>
        <button className="hero-btn">Get Started</button>
      </div>

      {/* ✅ Footer */}
      <footer className="footer">
        <p>© 2025 AERIES Law Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
