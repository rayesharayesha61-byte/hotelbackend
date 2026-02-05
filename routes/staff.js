const router = require("express").Router();
const db = require("../config/db");

// GET staff
router.get("/", (req, res) => {
  db.query("SELECT * FROM staff", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// ADD staff
router.post("/", (req, res) => {
  const { name, role } = req.body;
  db.query(
    "INSERT INTO staff (name, role, status) VALUES (?, ?, 'Active')",
    [name, role],
    (err) => {
      if (err) return res.send(err);
      res.json({ success: true });
    }
  );
});

// TOGGLE status
router.put("/:id", (req, res) => {
  db.query(
    "UPDATE staff SET status = IF(status='Active','Inactive','Active') WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.json({ success: true });
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM staff WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.json({ success: true });
    }
  );
});

module.exports = router;