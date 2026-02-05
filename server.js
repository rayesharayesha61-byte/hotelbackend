// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const menuRoutes = require("./routes/menu");
// const app = express();
// app.use(cors());
// app.use(express.json());
// destination: (req, file, cb) =>
//   cb(null, path.join(__dirname, "../uploads")),
// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/forgot-password", require("./routes/forgotPassword"));
// app.use("/menu", menuRoutes);
// app.listen(5000, () => console.log("Server running on port 5000"));






// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const menuRoutes = require("./routes/menu");

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use(express.json({ limit: "10mb" }));
// // 🔥 serve uploaded images
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/forgot-password", require("./routes/forgotpassword"));
// app.use("/menu", menuRoutes);

// // app.listen(5000, () => {
// //   console.log("Server running on port 5000");
// // });


// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on http://192.168.29.155:${PORT}`));
const express = require("express");
const cors = require("cors");
const path = require("path");
const menuRoutes = require("./routes/menu");

const app = express();

app.use(cors());

// ✅ FIXED BODY LIMIT (important for images)
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// ✅ serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/forgot-password", require("./routes/forgotpassword"));
app.use("/menu", menuRoutes);
app.use("/api/staff", require("./routes/staff"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/sales", require("./routes/sales"));
// const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`🚀 Server running on http://192.168.29.155:${PORT}`)
// // );

// app.listen(5000, "0.0.0.0", () => {
//   console.log("Server running on port 5000");
// });

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});