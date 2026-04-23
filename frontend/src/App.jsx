import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import UserListPage from "./pages/UserListPage"; // Import the new file!
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="main-nav">
        <Link to="/">🏠 Home</Link> | 
        <Link to="/register">📝 Register</Link> | 
        <Link to="/users">📋 View Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to the Final Project!</h1>} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/users" element={<UserListPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;