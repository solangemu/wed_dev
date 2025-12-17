import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        <i className="fa-solid fa-book"></i> Assessment
      </h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/create-quiz">Create Quiz</Link></li>
        <li><Link to="/take-quiz">Take Quiz</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
