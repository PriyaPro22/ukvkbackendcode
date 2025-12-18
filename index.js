import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./MODEL/user.js ";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 🔹 MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/UKVKSERVICES")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// 🔹 Login API
app.post("/login", async (req, res) => {
  const { emailOrPhone, password } = req.body;

  if (!emailOrPhone || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    // Save login data (demo purpose)
    const user = new User({ emailOrPhone, password });
    await user.save();

    res.json({ message: "Login data saved to MongoDB" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
