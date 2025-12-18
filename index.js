
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./MODEL/user.js";

const app = express();

// Middleware

app.use(express.json())
app.use(cors({
  origin: "https://ukvkservices.vercel.app",
  methods: ["GET", "POST"],
  credentials: true
}));


// Root route
app.get("/", (req, res) => {
  res.send("✅ UKVK Backend is running");
});

// MongoDB Connection
// MongoDB Connection
mongoose.connect(
  "mongodb+srv://priyaprogrammer22_db_user:Aymnyi9CaPWAXeoP@ukvk.7l1pv25.mongodb.net/UKVKPVT?appName=ukvk",
 
)
.then(() => console.log("✅ MongoDB Atlas Connected"))
.catch(err => console.error("❌ MongoDB Error:", err));

// Login API
app.post("/login", async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // sirf save, koi check nahi
    await User.create({ emailOrPhone, password });

    res.json({ message: "Request received successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Server Start

app.listen(3000, () => {
  console.log(`🚀 Server running on port ${3000}`);
});
