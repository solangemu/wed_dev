// const express = require("express");
// const db = require("../db");
// const jwt = require("jsonwebtoken");
// const router = express.Router();

// // 🧍 Register new user
// router.post("/register", (req, res) => {
//   const { name, email, password, role } = req.body;

//   const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
//   db.query(sql, [name, email, password, role || "student"], (err, result) => {
//     if (err) {
//       console.error("❌ Error inserting user:", err);
//       return res.status(500).json({ message: "Database error" });
//     }
//     res.json({ message: "✅ User registered successfully", userId: result.insertId });
//   });
// });

// // 🔐 Login user
// router.post("/login", (req, res) => {
//   const { email, password } = req.body;
//   const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

//   db.query(sql, [email, password], (err, results) => {
//     if (err) {
//       console.error("❌ Database error:", err);
//       return res.status(500).json({ success: false, message: "Database error" });
//     }

//     if (results.length === 0) {
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }

//     const user = results[0];

//     // ✅ Create JWT token
//     const token = jwt.sign(
//       { id: user.id, email: user.email, role: user.role },
//       "secretkey", // 👈 Replace with process.env.JWT_SECRET in production
//       { expiresIn: "1h" }
//     );

//     res.json({
//       success: true,
//       message: "✅ Login successful",
//       token,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   });
// });

// module.exports = router;

const express = require("express");
const db = require("../db");
const jwt = require("jsonwebtoken");
const router = express.Router();

// ✅ REGISTER
// ✅ REGISTER (Debugging version)
router.post("/register", (req, res) => {
 // console.log("📩 Incoming registration data:", req.body);
  const { name, email, password, role } = req.body;

  const sql = "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)";
  
  db.query(sql, [name, email, password, role || "student"], (err, result) => {
    if (err) {
      console.error("❌ MySQL Error inserting user:", err); // <-- show full MySQL error
      return res.status(500).json({ message: "Database error", error: err });
    }

    //console.log("✅ User inserted successfully:", result);
    res.json({ message: "✅ User registered successfully", id: result.insertId });
  });
});

// ✅ LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND password_hash = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length === 0)
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    const user = results[0];

    // ✅ JWT token creation
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  });
});


module.exports = router;

