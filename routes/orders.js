// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// // POST new order
// router.post("/", (req, res) => {
//   const { items, total } = req.body;

//   // Insert order
//   db.query("INSERT INTO orders (total) VALUES (?)", [total], (err, result) => {
//     if (err) return res.status(500).json(err);

//     const orderId = result.insertId;
//     const values = items.map(i => [orderId, i.name, i.qty, i.price]);

//     // Insert all items
//     db.query(
//       "INSERT INTO order_items (order_id, item_name, quantity, price) VALUES ?",
//       [values],
//       (err2) => {
//         if (err2) return res.status(500).json(err2);
//         res.json({ success: true });
//       }
//     );
//   });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// POST new order
router.post("/", (req, res) => {
  const { items, total } = req.body;

  // 🔒 Safety check
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Items missing or invalid" });
  }

  // Insert order
  db.query(
    "INSERT INTO orders (total) VALUES (?)",
    [total],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const orderId = result.insertId;

      const values = items.map(i => [
        orderId,
        i.name,
        i.qty,
        i.price
      ]);

      // Insert order items
      db.query(
        "INSERT INTO order_items (order_id, item_name, quantity, price) VALUES ?",
        [values],
        (err2) => {
          if (err2) return res.status(500).json(err2);
          res.json({ success: true, orderId });
        }
      );
    }
  );
});

module.exports = router;