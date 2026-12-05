
import express from "express";
import { pool } from "./db.js";

const app = express();

// Read JSON data
app.use(express.json());

// Register a new user
app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const result = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, password]
    );

    res.status(201).json({
      message: "User created successfully",
      user: result.rows[0]
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error creating user"
    });
  }
});

export default app;
