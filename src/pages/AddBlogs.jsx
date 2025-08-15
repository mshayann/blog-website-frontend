import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./addBlogs.css";

const AddBlogs = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(""); 
  const userId = localStorage.getItem("id");
  const navigate = useNavigate();

  async function getUser() {
    try {
      const response = await axios.get(
        `http://localhost:5000/myProfile/${userId}`
      );
      console.log(response.data.name);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  async function addBlogs() {
    try {
      const response = await axios.post(
        "http://localhost:5000/addBlog",
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      console.log(response.data);

      alert("Form submitted successfully");
      setTitle("");
      setContent("");
      setError(""); // clear error if successful

      navigate("/myBlogs");
    } catch (error) {
      console.error("Couldn't add blog", error);

      // Show error message from backend if available
      if (error.response && error.response.data) {
        setError(error.response.data.message || error.response.data);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    addBlogs();
  };

  return (
    <div className="add-blogs-container">
      <h2>Add a New Blog</h2>

      {/* Show error if exists */}
      {error && <p className="error-message">{error}</p>}

      <form className="blog-form" onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label>Content</label>
        <textarea
          placeholder="Write your blog content..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
        ></textarea>

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
};

export default AddBlogs;
