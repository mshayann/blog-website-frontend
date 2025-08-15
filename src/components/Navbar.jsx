import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // Check if logged in
  const userId = localStorage.getItem("id");
  

  const handleLogout = () => {
    localStorage.removeItem("token"); // Clear token
    console.log("token cleared");
    
    console.log(token);
    
    
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">Blog Site</Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/myblogs">My Blogs</Link>
        </li>
        <li>
          <Link to={`/myProfile/${userId}`}>My Profile</Link>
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
