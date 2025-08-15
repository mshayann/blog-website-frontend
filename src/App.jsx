import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AddBlogs from "./pages/AddBlogs";
import UpdateBlog from "./pages/UpdateBlog";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        
        <Route path = "/signup" element={<Signup />}/>
        <Route path = "/login" element = {<Login />}/>
        <Route path="/" element={<Home />} />
        <Route path="/addBlog" element={<AddBlogs />} />
        <Route path="/updateBlog/:id" element={<UpdateBlog />} />
      </Routes>
    </BrowserRouter>
  );
}
