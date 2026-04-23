import express from "express";
import cors from "cors";
import pool from "./db.js";
import dotenv from "dotenv";

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. GET all users (The "Read" operation)
// This is what the UserListPage.jsx will call
app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching users:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 2. POST a new user (The "Create" operation)
// This is what the Registration form will call
app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    
    // Simple validation to prevent empty entries
    if (!name || !email) {
      return res.status(400).json({ error: "Name and Email are required" });
    }

    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    
    console.log("✅ User registered:", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error saving user:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Use the PORT from environment variables (usually 3000 in Docker)
const PORT = process.env.PORT || 3000;

// Important: Listen on 0.0.0.0 so Docker can route traffic to the container
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});