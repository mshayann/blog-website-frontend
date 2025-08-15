import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const UpdateBlog = () => {
  const navigate = useNavigate();
  const { id: blogId } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  async function getBlogDetails() {
    const response = await axios.get(`http://localhost:5000/getBlog/${blogId}`);

    setTitle(response.data.title);
    setContent(response.data.content);
    setAuthor(response.data.author);
  }
// eslint-disable-next-line
  useEffect(() => {
    getBlogDetails();
  }, []); // Empty dependency array

  async function updateBlog() {
    try {
      const response = await axios.patch(
        `http://localhost:5000/updateBlog/${blogId}`,
        {
          title,
          content,
          author,
        }
      );
      console.log(response.data);
    } catch (error) {
      console.error("couldnt update the blog");
    }
    navigate("/");
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    updateBlog();
  };
  return (
    <div className="add-blogs-container">
      <h2>Update Blog</h2>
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

        <label>Author</label>
        <input
          type="text"
          placeholder="Enter author name"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          required
        />

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
};

export default UpdateBlog;
