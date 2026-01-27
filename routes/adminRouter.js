const express = require("express");
const router = express.Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "G5xU9eNX";

// ログイン画面
router.get("/login", (req, res) => {
  res.render("admin-login", { error: null });
});

// ログイン処理
router.post("/login", (req, res) => {
  const { password } = req.body;

  if (password === ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect("/edit"); // 編集ページへ
  }

  return res.status(401).render("admin-login", { error: "パスワードが違います" });
});

// ログアウト
// adminRouter.js
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/admin/login");
  });
});


module.exports = router;
