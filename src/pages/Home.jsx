import { React, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  async function fetchBlogs() {
    try {
      const response = await axios.get("http://localhost:5000/getBlogs");
      console.log(response.data); // Retrieved data here
      setBlogs(response.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    fetchBlogs();
  }, []);

  async function deleteBlog(blogId) {
    try {
      const response = await axios.delete(
        `http://localhost:5000/deleteBlog/${blogId}`
      );
      console.log("Item deleted successfully:", response.status);
      fetchBlogs();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  }

  return (
    <div>
      <div style={{ maxWidth: "700px", margin: "auto", padding: "20px" }}>
        <h1>All Blogs</h1>
        <Link
          to="/addBlog"
          style={{
            display: "inline-block",
            marginBottom: "20px",
            textDecoration: "none",
            background: "#007bff",
            color: "#fff",
            padding: "10px 15px",
            borderRadius: "5px",
          }}
        >
          + Add New Blog
        </Link>
        {blogs.map(({ _id, title, content, author }) => (
          <Link to={`/viewBlog/${_id}`} 
           style={{ textDecoration: "none", color: "inherit" }}>
          <div
            key={_id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              boxShadow: "0 0 5px #ccc",
            }}
          >
            <h2 style={{ marginBottom: "10px" }}>{title}</h2>
            <p style={{ color: "#555" }}>
              {content.length > 200 ? content.slice(0, 200) + "..." : content}
            </p>
            <p style={{ fontStyle: "italic", color: "#888" }}>By {author}</p>
            <div>
              
           
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
