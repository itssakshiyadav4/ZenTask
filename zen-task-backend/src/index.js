const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");  // ✅ add this

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Enable CORS (allow frontend on 8080 to call backend on 5000)
app.use(
  cors({
    origin: "http://localhost:8080", // your frontend dev server
    credentials: true,
  })
);

// Middleware
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Simple route to test
app.get("/", (req, res) => {
  res.send("Zen Task Backend is running 🚀");
});

// Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
