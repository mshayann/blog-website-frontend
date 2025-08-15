import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const MyProfile = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  // const { id: paramId } = useParams(); // if coming from URL
  const userId = localStorage.getItem("id"); // fallback to localStorage

  useEffect(() => {
    if (!userId) return; // avoid unnecessary request

    async function fetchProfile() {
      try {
        const response = await axios.get(`http://localhost:5000/myProfile/${userId}`);
        setUser(response.data);
      } catch (err) {
        console.error("Error fetching profile", err);
      }
    }

    fetchProfile();
  }, [userId]);

  return (
    <div style={{
      maxWidth: "500px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      backgroundColor: "#fff",
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>My Profile</h2>
      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold", display: "block" }}>Name:</label>
        <p style={{ margin: "5px 0", fontSize: "16px" }}>{user.name}</p>
      </div>
      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold", display: "block" }}>Email:</label>
        <p style={{ margin: "5px 0", fontSize: "16px" }}>{user.email}</p>
      </div>
    </div>
  );
};

export default MyProfile;
