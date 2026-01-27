const express = require("express");
const path = require("path");
const multer = require("multer");
const requireAdmin = require("../middlewares/requireAdmin");

const router = express.Router();

// 保存先とファイル名
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../public/uploads")),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) return cb(new Error("画像ファイルのみアップロードできます"));
    cb(null, true);
  },
});

// 編集ページ（ログイン必須）
router.get("/", requireAdmin, (req, res) => {
  res.render("edit", { work: null, action: "/work" });
});

module.exports = router;
