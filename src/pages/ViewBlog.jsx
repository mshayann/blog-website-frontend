import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
const ViewBlog = () => {
    const {id : blogId} = useParams();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");
    // const userId = 
    
    async function showBlog() {
      
      const response = await axios.get(
        `http://localhost:5000/viewBlog/${blogId}`
        
      );
      
      setTitle(response.data.title);
      setContent(response.data.content);
      setAuthor(response.data.author)
      
      
      console.log(response.data);
      
    }

  useEffect(() => {
    
    showBlog();
  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1>{title}</h1>
      <p style={{ fontStyle: "italic", color: "#888" }}>By {author}</p>
      <div style={{ marginTop: "20px", lineHeight: "1.6", fontSize: "16px" }}>
        {content}
      </div>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          textDecoration: "none",
          background: "#007bff",
          color: "#fff",
          padding: "10px 15px",
          borderRadius: "5px",
        }}
      >
        ← Back to All Blogs
      </Link>
    </div>
  );
};

export default ViewBlog;
