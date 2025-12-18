import dotenv from "dotenv";
dotenv.config(); // 🔥 env load here

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./MODEL/user.js";

const app = express();

// Middleware
const cors = require("cors");

app.use(cors({
  origin: "https://ukvk.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// Root route
app.get("/", (req, res) => {
  res.send("✅ UKVK Backend is running");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Login API
app.post("/login", async (req, res) => {
  const { emailOrPhone, password } = req.body;

  if (!emailOrPhone || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const user = new User({ emailOrPhone, password });
    await user.save();

    res.json({ message: "Login data saved to MongoDB" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
