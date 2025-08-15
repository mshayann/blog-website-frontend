import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // Check if logged in

  const handleLogout = () => {
    localStorage.removeItem("token"); // Clear token
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">BlogSite</Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/myblogs">My Blogs</Link>
        </li>
        <li>
          <Link to="/profile">My Profile</Link>
        </li>
        {token ? (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
