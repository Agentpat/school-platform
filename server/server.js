const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Routes
const schoolRoutes = require("./routes/schoolRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const newsRoutes = require("./routes/newsRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const admissionRoutes = require("./routes/admissionRoutes");
const publicRoutes = require("./routes/publicRoutes");
// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json());

// API Routes

app.use("/api/schools", schoolRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/news", newsRoutes);

app.use("/api/gallery", galleryRoutes);

app.use("/api/admissions", admissionRoutes);

app.use("/api/public", publicRoutes)

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,

    message: "School Platform API Running 🚀",

    environment: process.env.NODE_ENV || "development",
  });
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
