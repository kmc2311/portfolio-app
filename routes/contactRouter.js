const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, category, message } = req.body;

  try {
    // ✅ Gmail送信用（アプリパスワード前提）
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER, // ← Gmailアドレス
        pass: process.env.MAIL_PASS, // ← Gmailのアプリパスワード(16桁)
      },
    });

    await transporter.sendMail({
      from: `Portfolio Contact <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_TO || "kumakumaaiue04@gmail.com",
      replyTo: email,
      subject: `【CONTACT】${category} / ${name}`,
      text:
        `【お名前】\n${name}\n\n` +
        `【メール】\n${email}\n\n` +
        `【種別】\n${category}\n\n` +
        `【内容】\n${message}\n`,
    });

    return res.render("contact", { sent: true });
  } catch (err) {
    console.error("CONTACT SEND ERROR:", err);
    return res.render("contact", { sent: false, error: true });
  }
});

module.exports = router;
