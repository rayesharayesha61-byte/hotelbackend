const express = require("express");
const router = express.Router();
const db = require("../config/db");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");

// 🔥 Generate 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}


// Send OTP
router.post("/send-otp", (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  const otp = generateOTP();

  // Save OTP in DB
  db.query(
    "INSERT INTO forgot_password_otp (email, otp) VALUES (?, ?)",
    [email, otp],
    (err) => {
      if (err) return res.status(500).json({ message: "DB error" });

      // ✅ Send OTP by email
      // const transporter = nodemailer.createTransport({
      //   service: "gmail",
      //   auth: {
      //     user: "rayesharayesha61@gmail.com", // your Gmail
      //     pass: "yrspvvvsrudrucbj"           // Gmail App Password
      //   }
      // });
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rayesharayesha61@gmail.com",
    pass: "yrspvvvsrudrucbj" 
  },
  tls: {
    rejectUnauthorized: false
  }
});
      const mailOptions = {
        from: "Hotel Management <rayesharayesha61@gmail.com>",
        to: email,
        subject: "OTP for Forgot Password",
        text: `Your OTP is ${otp}. It is valid for 5 minutes.`
      };

      transporter.sendMail(mailOptions, (error) => {
        if (error) {
          console.log("EMAIL ERROR ❌", error);
          return res.status(500).json({ message: "Email send failed" });
        }

        res.status(200).json({ message: "OTP sent successfully" });
      });
    }
  );
});


router.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword)
    return res.status(400).json({ message: "Email, OTP, and new password required" });

  try {
    //  Get latest OTP
    db.query(
      "SELECT * FROM forgot_password_otp WHERE email=? ORDER BY id DESC LIMIT 1",
      [email],
      async (err, otpRows) => {
        if (err) {
          console.log("DB ERROR fetching OTP ❌", err);
          return res.status(500).json({ message: "DB error" });
        }

        if (!otpRows.length) return res.status(400).json({ message: "OTP not found" });
        if (otpRows[0].otp !== otp) return res.status(400).json({ message: "Invalid OTP" });

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        //  Update user password
        db.query(
          "UPDATE users SET password=? WHERE email=?",
          [hashedPassword, email],
          (err2, result) => {
            if (err2) {
              console.log("DB ERROR updating password ❌", err2);
              return res.status(500).json({ message: "DB error" });
            }

            console.log("Password update result:", result);

            if (result.affectedRows === 0) {
              return res.status(400).json({ message: "User not found, password not updated" });
            }

            // Delete used OTP
            db.query("DELETE FROM forgot_password_otp WHERE email=?", [email], (err3) => {
              if (err3) console.log("Failed to delete OTP ❌", err3);
            });

            console.log(`Password updated for ${email}`);
            res.json({ message: "Password reset successful" });
          }
        );
      }
    );
  } catch (err) {
    console.log("Server ERROR ❌", err);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;