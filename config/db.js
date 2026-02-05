const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "rayesha",
  database: "hotel_management"
});

db.connect(() => console.log("MySQL Connected"));
module.exports = db;