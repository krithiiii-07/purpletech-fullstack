const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const contactRoutes = require("./routes/contact.routes");

dotenv.config();

const app = express();

/* ── Middleware ────────────────────────────────────────────────────────────── */
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ── Routes ────────────────────────────────────────────────────────────────── */
app.use("/api/contact", contactRoutes);

/* ── Health check ──────────────────────────────────────────────────────────── */
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "PurpleTech API is running 🚀" });
});

/* ── 404 handler ───────────────────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

/* ── Global error handler ──────────────────────────────────────────────────── */
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ success: false, message: "Internal server error." });
});

/* ── Database + Server start ───────────────────────────────────────────────── */
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅  MongoDB connected");
    app.listen(PORT, () => {
      console.log(`🚀  Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌  MongoDB connection failed:", err.message);
    process.exit(1);
  });
