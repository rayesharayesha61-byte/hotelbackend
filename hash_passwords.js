const db = require("./config/db"); // require your normal db.js
const bcrypt = require("bcrypt");

// Select all users
db.query("SELECT id, password FROM users", async (err, results) => {
  if (err) throw err;

  for (let user of results) {
    // Skip if password already hashed
    if (!user.password.startsWith("$2b$")) {
      const hashed = await bcrypt.hash(user.password, 10);

      db.query(
        "UPDATE users SET password=? WHERE id=?",
        [hashed, user.id],
        (err) => {
          if (err) console.log(err);
          else console.log(`Password hashed for user ID: ${user.id}`);
        }
      );
    }
  }
});