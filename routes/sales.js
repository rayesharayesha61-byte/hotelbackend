const express = require("express");
const router = express.Router();
const db = require("../config/db"); // your MySQL connection

// GET item-wise sales
router.get("/items", (req, res) => {
  const sql = `
    SELECT 
      item_name AS name,
      SUM(quantity) AS quantity,
      SUM(quantity * price) AS total_amount
    FROM order_items
    GROUP BY item_name
    ORDER BY total_amount DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// 🔹 TOTAL SALES (ALL TIME)
router.get("/total", (req, res) => {
  db.query(
    "SELECT IFNULL(SUM(total),0) AS total FROM orders",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ total: result[0].total });
    }
  );
});

// 🔹 DAILY SALES (TODAY)
router.get("/daily", (req, res) => {
  db.query(
    `SELECT IFNULL(SUM(total),0) AS total 
     FROM orders 
     WHERE DATE(created_at) = CURDATE()`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ total: result[0].total });
    }
  );
});

// 🔹 MONTHLY SALES (CURRENT MONTH)
router.get("/monthly", (req, res) => {
  db.query(
    `SELECT IFNULL(SUM(total),0) AS total 
     FROM orders 
     WHERE MONTH(created_at) = MONTH(CURDATE())
     AND YEAR(created_at) = YEAR(CURDATE())`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ total: result[0].total });
    }
  );
});
module.exports = router;