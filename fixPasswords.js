const bcrypt = require("bcrypt");
const db = require("./config/db");

db.query("SELECT id, password FROM users", async (err, users) => {
  if (err) {
    console.log(err);
    return;
  }

  for (let user of users) {
    // If password is NOT bcrypt
    if (!user.password.startsWith("$2b$")) {
      const hashed = await bcrypt.hash(user.password, 10);

      db.query(
        "UPDATE users SET password=? WHERE id=?",
        [hashed, user.id]
      );
    }
  }

  console.log("✅ All old passwords converted to bcrypt");
});