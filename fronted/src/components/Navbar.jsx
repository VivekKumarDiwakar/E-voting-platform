import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    // We use window.location.href to force a full page reload to update the navbar
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Voting App
      </Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/results">Results</Link> {/* ✅ Add this link */}
        <Link to="/admin">Admin</Link>
        {token ? (
          <button onClick={handleLogout} className="navbar-button">
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
