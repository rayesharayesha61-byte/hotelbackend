const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", err });

    if (result.length === 0)
      return res.status(401).json({ message: "Invalid Email" });

    const user = result[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(401).json({ message: "Invalid Password" });

    res.json({
      id: user.id,
      name: user.name,
      role: user.role
    });
  });
});

module.exports = router;