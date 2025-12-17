require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// ✅ Import routes
const userRoutes = require("./routes/userRoutes");
const quizRoutes = require("./routes/quizRoutes");
const aiRoutes = require("./routes/aiRoutes");

// ✅ Register routes
app.use("/api/users", userRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/ai", aiRoutes);
const router = require("express").Router();

router.get("/test", (req, res) => {
  res.json({ message: "User route working!" });
});

app.listen(5000, () => {
  console.log("✅ Backend running on port 5000");
});
