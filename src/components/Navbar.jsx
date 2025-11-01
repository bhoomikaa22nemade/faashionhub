import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* 🔗 Logo text linked to Home */}
      <Link to="/" className="logo">
        Fashion Hub
      </Link>

      {/* 🔗 Nav Links */}
      <div className="nav-links">
       
        <Link to="/men">Men</Link>
        <Link to="/women">Women</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </nav>
  );
}

export default Navbar;

