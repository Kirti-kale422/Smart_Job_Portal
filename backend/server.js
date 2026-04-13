const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./src/config/db");
const authMiddleware = require("./src/middleware/authMiddleware");
const jobRoutes = require("./src/routes/jobRoutes");
const authRoutes = require("./src/routes/authRoutes");
const applicationRoute=require("./src/routes/applicationRoutes");
const interviewRoutes=require("./src/routes/interviewRoutes");
const candidateRoutes = require("./src/routes/candidateRoutes");
const profileRoutes=require("./src/routes/profileRoutes");
const app = express();

// =========================
// CONNECT DATABASE
// =========================
connectDB();

// =========================
// MIDDLEWARES
// =========================
app.use(cors());
app.use(express.json());

// =========================
// TEST ROUTE
// =========================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// =========================
// ROUTES
// =========================
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications",applicationRoute );
app.use("/uploads", express.static("uploads"));
app.use("/api/interviews",interviewRoutes);
app.use("/api/candidate", candidateRoutes);
app.use("/api/profile",profileRoutes);
// =========================
// PROTECTED ROUTE (TEST)
// =========================
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed protected route!",
    user: req.user,
  });
});

// =========================
// START SERVER
// =========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});