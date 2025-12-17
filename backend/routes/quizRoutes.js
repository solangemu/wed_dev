const express = require("express");
const db = require("../db");
const router = express.Router();

// ✅ Get All Quizzes
router.get("/all", (req, res) => {
  const sql = "SELECT * FROM quizzes";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(results);
  });
});

// ✅ Create Quiz (Teacher only)
router.post("/create", (req, res) => {
  const { title, question, optionA, optionB, optionC, optionD, correct, teacherId } = req.body;

  const sql = `
    INSERT INTO quizzes (title, question, optionA, optionB, optionC, optionD, correct, teacherId)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [title, question, optionA, optionB, optionC, optionD, correct, teacherId], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });

    res.json({ message: "Quiz created successfully", quizId: result.insertId });
  });
});

module.exports = router;
