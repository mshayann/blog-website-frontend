import React, { useState } from "react";
import "./signup.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function addUser() {
    try {
      const response = await axios.post("http://localhost:5000/signup", {
        name,
        email,
        password,
      });
      console.log(response.data);
      setName("");
      setEmail("");
      setPassword("");
      setMessage("Account created successfully");
      navigate("/login");
      
    } catch (error) {
      console.error(error);
      setMessage(error.response.data);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    addUser();
  }

  return (
    <div className="signup-container">
      <h2>Create Account</h2>
      {message ? <p>{message} </p> : null}
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        <small style= {{padding:"10px"}}>Already have an account? <Link to = "/login">Login</Link></small>

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
