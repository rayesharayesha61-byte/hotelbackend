// // // // // // // // const express = require("express");
// // // // // // // // const router = express.Router();
// // // // // // // // const db = require("../config/db");
// // // // // // // // const multer = require("multer");

// // // // // // // // // Multer config
// // // // // // // // const storage = multer.diskStorage({
// // // // // // // //   destination: (req, file, cb) => cb(null, "uploads/"),
// // // // // // // //   filename: (req, file, cb) =>
// // // // // // // //     cb(null, Date.now() + "-" + file.originalname),
// // // // // // // // });

// // // // // // // // const upload = multer({ storage });

// // // // // // // // // GET ALL MENU
// // // // // // // // router.get("/", (req, res) => {
// // // // // // // //   db.query("SELECT * FROM menu", (err, result) => {
// // // // // // // //     if (err) return res.status(500).json(err);
// // // // // // // //     res.json(result);
// // // // // // // //   });
// // // // // // // // });

// // // // // // // // // ADD MENU WITH IMAGE
// // // // // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // // // // //   const { name, price } = req.body;
// // // // // // // //   const image = req.file ? req.file.filename : null;

// // // // // // // //   db.query(
// // // // // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // // // // //     [name, price, image],
// // // // // // // //     (err) => {
// // // // // // // //       if (err) return res.status(500).json(err);
// // // // // // // //       res.json({ message: "Menu added successfully" });
// // // // // // // //     }
// // // // // // // //   );
// // // // // // // // });

// // // // // // // // // DELETE MENU
// // // // // // // // router.delete("/:id", (req, res) => {
// // // // // // // //   db.query("DELETE FROM menu WHERE id=?", [req.params.id], (err) => {
// // // // // // // //     if (err) return res.status(500).json(err);
// // // // // // // //     res.json({ message: "Deleted" });
// // // // // // // //   });
// // // // // // // // });

// // // // // // // // module.exports = router;
// // // // // // // const express = require("express");
// // // // // // // const router = express.Router();
// // // // // // // const db = require("../config/db");
// // // // // // // const multer = require("multer");
// // // // // // // const path = require("path");

// // // // // // // // Multer config
// // // // // // // const storage = multer.diskStorage({
// // // // // // //   destination: (req, file, cb) => cb(null, "uploads/"),
// // // // // // //   filename: (req, file, cb) =>
// // // // // // //     cb(null, Date.now() + path.extname(file.originalname)),
// // // // // // // });

// // // // // // // const fileFilter = (req, file, cb) => {
// // // // // // //   if (file.mimetype.startsWith("image/")) cb(null, true);
// // // // // // //   else cb(new Error("Only images allowed"), false);
// // // // // // // };

// // // // // // // const upload = multer({
// // // // // // //   storage,
// // // // // // //   limits: { fileSize: 5 * 1024 * 1024 },
// // // // // // //   fileFilter,
// // // // // // // });

// // // // // // // // GET MENU
// // // // // // // router.get("/", (req, res) => {
// // // // // // //   db.query("SELECT * FROM menu", (err, result) => {
// // // // // // //     if (err) return res.status(500).json(err);
// // // // // // //     res.json(result);
// // // // // // //   });
// // // // // // // });

// // // // // // // // ADD MENU
// // // // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // // // //   const { name, price } = req.body;
// // // // // // //   const image = req.file ? req.file.filename : null;

// // // // // // //   db.query(
// // // // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // // // //     [name, price, image],
// // // // // // //     err => {
// // // // // // //       if (err) return res.status(500).json(err);
// // // // // // //       res.json({ message: "Menu added" });
// // // // // // //     }
// // // // // // //   );
// // // // // // // });

// // // // // // // // DELETE MENU
// // // // // // // router.delete("/:id", (req, res) => {
// // // // // // //   db.query("DELETE FROM menu WHERE id=?", [req.params.id], err => {
// // // // // // //     if (err) return res.status(500).json(err);
// // // // // // //     res.json({ message: "Deleted" });
// // // // // // //   });
// // // // // // // });

// // // // // // // module.exports = router;
// // // // // // const express = require("express");
// // // // // // const router = express.Router();
// // // // // // const db = require("../config/db");
// // // // // // const multer = require("multer");
// // // // // // const path = require("path");

// // // // // // // Multer config
// // // // // // const storage = multer.diskStorage({
// // // // // //   destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
// // // // // //   filename: (req, file, cb) =>
// // // // // //     cb(null, Date.now() + path.extname(file.originalname)),
// // // // // // });

// // // // // // const fileFilter = (req, file, cb) => {
// // // // // //   if (file.mimetype.startsWith("image/")) cb(null, true);
// // // // // //   else cb(new Error("Only images allowed"), false);
// // // // // // };

// // // // // // const upload = multer({
// // // // // //   storage,
// // // // // //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
// // // // // //   fileFilter,
// // // // // // });

// // // // // // // GET all menu items
// // // // // // router.get("/", (req, res) => {
// // // // // //   db.query("SELECT * FROM menu", (err, result) => {
// // // // // //     if (err) return res.status(500).json(err);
// // // // // //     res.json(result);
// // // // // //   });
// // // // // // });

// // // // // // // ADD menu item with image
// // // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // // //   console.log("Received file:", req.file); // check if file is received
// // // // // //   const { name, price } = req.body;
// // // // // //   const image = req.file ? req.file.filename : null;

// // // // // //   db.query(
// // // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // // //     [name, price, image],
// // // // // //     err => {
// // // // // //       if (err) return res.status(500).json(err);
// // // // // //       res.json({ message: "Menu added successfully", image });
// // // // // //     }
// // // // // //   );
// // // // // // });

// // // // // // // DELETE menu item
// // // // // // router.delete("/:id", (req, res) => {
// // // // // //   db.query("DELETE FROM menu WHERE id=?", [req.params.id], err => {
// // // // // //     if (err) return res.status(500).json(err);
// // // // // //     res.json({ message: "Deleted" });
// // // // // //   });
// // // // // // });

// // // // // // module.exports = router;
// // // // // const express = require("express");
// // // // // const router = express.Router();
// // // // // const db = require("../config/db"); // your MySQL connection
// // // // // const multer = require("multer");
// // // // // const path = require("path");

// // // // // // 1️⃣ Multer storage
// // // // // const storage = multer.diskStorage({
// // // // //   destination: (req, file, cb) => cb(null, "uploads/"), // uploads folder
// // // // //   filename: (req, file, cb) => Date.now() + path.extname(file.originalname),
// // // // // });

// // // // // // 2️⃣ Multer filter (only images)
// // // // // const fileFilter = (req, file, cb) => {
// // // // //   if (file.mimetype.startsWith("image/")) cb(null, true);
// // // // //   else cb(new Error("Only images allowed"), false);
// // // // // };

// // // // // // 3️⃣ Multer instance
// // // // // const upload = multer({ storage, limits: { fileSize: 5*1024*1024 }, fileFilter });

// // // // // // 4️⃣ GET menu
// // // // // router.get("/", (req, res) => {
// // // // //   db.query("SELECT * FROM menu", (err, result) => {
// // // // //     if (err) return res.status(500).json(err);
// // // // //     res.json(result);
// // // // //   });
// // // // // });

// // // // // // 5️⃣ ADD menu with image
// // // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // // //   console.log("File received:", req.file); // ✅ Debug: check if multer gets file
// // // // // //   const { name, price } = req.body;
// // // // // //   const image = req.file ? req.file.filename : null;

// // // // // //   db.query(
// // // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // // //     [name, price, image],
// // // // // //     err => {
// // // // // //       if (err) return res.status(500).json(err);
// // // // // //       res.json({ message: "Menu added", image });
// // // // // //     }
// // // // // //   );
// // // // // // });
// // // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // // //   console.log("Body:", req.body);  // name, price
// // // // // //   console.log("File:", req.file);  // multer should get the file

// // // // // //   const { name, price } = req.body;
// // // // // //   const image = req.file ? req.file.filename : null; // filename saved in uploads/

// // // // // //   db.query(
// // // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // // //     [name, price, image],
// // // // // //     err => {
// // // // // //       if (err) return res.status(500).json(err);
// // // // // //       res.json({ message: "Menu added", image });
// // // // // //     }
// // // // // //   );
// // // // // // });

// // // // // router.post("/", upload.single("image"), (req, res) => {
// // // // //   console.log("Body:", req.body);
// // // // //   console.log("File:", req.file); // multer should now see the file

// // // // //   const { name, price } = req.body;
// // // // //   const image = req.file ? req.file.filename : null;

// // // // //   db.query(
// // // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // // //     [name, price, image],
// // // // //     err => {
// // // // //       if (err) return res.status(500).json(err);
// // // // //       res.json({ message: "Menu added", image });
// // // // //     }
// // // // //   );
// // // // // });
// // // // // // 6️⃣ DELETE menu
// // // // // router.delete("/:id", (req, res) => {
// // // // //   db.query("DELETE FROM menu WHERE id=?", [req.params.id], err => {
// // // // //     if (err) return res.status(500).json(err);
// // // // //     res.json({ message: "Deleted" });
// // // // //   });
// // // // // });

// // // // // module.exports = router;
// // // // const express = require("express");
// // // // const router = express.Router();
// // // // const db = require("../config/db"); // MySQL connection
// // // // const multer = require("multer");
// // // // const path = require("path");
// // // // const fs = require("fs");

// // // // // 1️⃣ Make sure uploads folder exists
// // // // const uploadDir = path.join(__dirname, "../uploads");
// // // // if (!fs.existsSync(uploadDir)) {
// // // //   fs.mkdirSync(uploadDir);
// // // // }

// // // // // 2️⃣ Multer storage configuration
// // // // const storage = multer.diskStorage({
// // // //   destination: (req, file, cb) => cb(null, uploadDir),
// // // //   filename: (req, file, cb) => Date.now() + path.extname(file.originalname),
// // // // });

// // // // // 3️⃣ Multer filter (only images)
// // // // const fileFilter = (req, file, cb) => {
// // // //   if (file.mimetype.startsWith("image/")) cb(null, true);
// // // //   else cb(new Error("Only image files are allowed!"), false);
// // // // };

// // // // // 4️⃣ Multer instance
// // // // const upload = multer({
// // // //   storage,
// // // //   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
// // // //   fileFilter,
// // // // });

// // // // // 5️⃣ GET all menu items
// // // // router.get("/", (req, res) => {
// // // //   db.query("SELECT * FROM menu", (err, result) => {
// // // //     if (err) return res.status(500).json(err);
// // // //     res.json(result);
// // // //   });
// // // // });

// // // // // 6️⃣ ADD menu item with image
// // // // router.post("/", upload.single("image"), (req, res) => {
// // // //   console.log("Body:", req.body);
// // // //   console.log("File:", req.file);

// // // //   const { name, price } = req.body;
// // // //   const image = req.file ? req.file.filename : null;

// // // //   db.query(
// // // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // // //     [name, price, image],
// // // //     (err, result) => {
// // // //       if (err) return res.status(500).json(err);
// // // //       res.json({ message: "Menu added successfully", image });
// // // //     }
// // // //   );
// // // // });

// // // // // 7️⃣ DELETE menu item
// // // // router.delete("/:id", (req, res) => {
// // // //   const id = req.params.id;

// // // //   // First, get the image filename to delete from disk
// // // //   db.query("SELECT image FROM menu WHERE id=?", [id], (err, result) => {
// // // //     if (err) return res.status(500).json(err);

// // // //     const image = result[0]?.image;
// // // //     if (image) {
// // // //       const filePath = path.join(uploadDir, image);
// // // //       if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
// // // //     }

// // // //     // Then delete the DB record
// // // //     db.query("DELETE FROM menu WHERE id=?", [id], (err2) => {
// // // //       if (err2) return res.status(500).json(err2);
// // // //       res.json({ message: "Menu item deleted" });
// // // //     });
// // // //   });
// // // // });

// // // // module.exports = router;
// // // const express = require("express");
// // // const router = express.Router();
// // // const db = require("../config/db");
// // // const multer = require("multer");
// // // const path = require("path");

// // // // Multer storage
// // // const storage = multer.diskStorage({
// // //   destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
// // //   filename: (req, file, cb) => Date.now() + path.extname(file.originalname),
// // // });

// // // // Only images
// // // const fileFilter = (req, file, cb) => {
// // //   if (file.mimetype.startsWith("image/")) cb(null, true);
// // //   else cb(new Error("Only images allowed"), false);
// // // };

// // // const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter });

// // // // Add menu
// // // router.post("/", upload.single("image"), (req, res) => {
// // //   console.log("Body:", req.body);  // name, price
// // //   console.log("File:", req.file);  // multer should see file

// // //   const { name, price } = req.body;
// // //   const image = req.file ? req.file.filename : null;

// // //   db.query(
// // //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// // //     [name, price, image],
// // //     (err) => {
// // //       if (err) return res.status(500).json(err);
// // //       res.json({ message: "Menu added", image });
// // //     }
// // //   );
// // // });

// // // module.exports = router;
// // const express = require("express");
// // const router = express.Router();
// // const db = require("../config/db");
// // const multer = require("multer");
// // const path = require("path");
// // const fs = require("fs");

// // // Ensure uploads folder exists
// // const uploadDir = path.join(__dirname, "../uploads");
// // if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// // // Multer storage
// // const storage = multer.diskStorage({
// //   destination: (req, file, cb) => cb(null, uploadDir),
// //   filename: (req, file, cb) => Date.now() + path.extname(file.originalname),
// // });

// // const fileFilter = (req, file, cb) => {
// //   if (file.mimetype.startsWith("image/")) cb(null, true);
// //   else cb(new Error("Only images allowed"), false);
// // };

// // const upload = multer({ storage, fileFilter });

// // // Add menu
// // router.post("/", upload.single("image"), (req, res) => {
// //   console.log("Body:", req.body); // name, price
// //   console.log("File:", req.file); // multer file

// //   const { name, price } = req.body;
// //   const image = req.file ? req.file.filename : null;

// //   db.query(
// //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// //     [name, price, image],
// //     err => {
// //       if (err) return res.status(500).json(err);
// //       res.json({ message: "Menu added successfully", image });
// //     }
// //   );
// // });

// // // Get all menu
// // router.get("/", (req, res) => {
// //   db.query("SELECT * FROM menu", (err, result) => {
// //     if (err) return res.status(500).json(err);
// //     res.json(result);
// //   });
// // });

// // // Delete menu
// // router.delete("/:id", (req, res) => {
// //   db.query("DELETE FROM menu WHERE id=?", [req.params.id], err => {
// //     if (err) return res.status(500).json(err);
// //     res.json({ message: "Deleted" });
// //   });
// // });

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");
// const multer = require("multer");
// const path = require("path");

// // storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, path.join(__dirname, "../uploads"));
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + ".jpg"); // ✅ simple & safe
//   },
// });

// const upload = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// // ADD MENU
// router.post("/", upload.single("image"), (req, res) => {
//   console.log("BODY:", req.body);
//   console.log("FILE:", req.file);

//   const { name, price } = req.body;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
//     [name, price, image],
//     (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ success: true, image });
//     }
//   );
// });

// // GET MENU
// router.get("/", (req, res) => {
//   db.query("SELECT * FROM menu", (err, result) => {
//     if (err) return res.status(500).json(err);
//     res.json(result);
//   });
// });

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// // GET
// // router.get("/", (req, res) => {
// //   db.query("SELECT * FROM menu", (err, result) => {
// //     if (err) return res.status(500).json(err);
// //     res.json(result);
// //   });
// // });
// router.get("/", (req, res) => {
//   db.query("SELECT * FROM menu", (err, result) => {
//     if (err) return res.status(500).json(err);
//     res.json(result); // includes type now
//   });
// });
// // ADD
// // router.post("/", (req, res) => {
// //   const { name, price, image } = req.body;

// //   db.query(
// //     "INSERT INTO menu (name, price, image) VALUES (?, ?, ?)",
// //     [name, price, image],
// //     (err) => {
// //       if (err) return res.status(500).json(err);
// //       res.json({ success: true });
// //     }
// //   );
// // });
// router.post("/", (req, res) => {
//   const { name, price, image, type } = req.body;

//   db.query(
//     "INSERT INTO menu (name, price, image, type) VALUES (?, ?, ?, ?)",
//     [name, price, image, type || "veg"], // fallback to veg
//     (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ success: true });
//     }
//   );
// });
// // DELETE
// router.delete("/:id", (req, res) => {
//   db.query(
//     "DELETE FROM menu WHERE id=?",
//     [req.params.id],
//     (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ success: true });
//     }
//   );
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ALL MENU ITEMS
router.get("/", (req, res) => {
  db.query("SELECT * FROM menu", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ADD MENU ITEM
router.post("/", (req, res) => {
  const { name, price, image, type, mealType } = req.body;

  if (!name || !price || !image) {
    return res.status(400).json({ message: "Missing fields" });
  }

  db.query(
    "INSERT INTO menu (name, price, image, type, mealType) VALUES (?, ?, ?, ?, ?)",
    [
      name,
      price,
      image,
      type || "veg",
      mealType || "breakfast"
    ],
    (err) => {
      if (err) {
        console.log("Menu insert error:", err);
        return res.status(500).json(err);
      }
      res.json({ success: true });
    }
  );
});

// DELETE MENU ITEM
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM menu WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

module.exports = router;