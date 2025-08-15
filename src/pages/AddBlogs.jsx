import React, { useState } from "react";
import { useNavigate  } from "react-router-dom";
import axios from "axios";
import "./addBlogs.css";

const AddBlogs = () => {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");
    const navigate = useNavigate();
    async function addBlogs() {
        try{
            const response = await axios.post("http://localhost:5000/addBlog",{
                title,
                content,
                author
            });
            console.log(response.data);
            
            alert("form submitted successfully");
            setTitle("");
            setContent("");
            setAuthor("");  
            
            navigate("/")
            
            
        }
        catch(error){
            console.error("Couldn't add blog",error);
            
        }
    }
    const handleSubmit = (event) => {
         event.preventDefault();
         addBlogs();


    }

  return (
    <div className="add-blogs-container">
      <h2>Add a New Blog</h2>
      <form className="blog-form" onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter blog title"
          value = {title}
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
          onChange={(event) => setAuthor(event.target.value) }
          required
        />

        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
};

export default AddBlogs;
