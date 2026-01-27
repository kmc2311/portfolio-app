const express = require("express");
const multer = require("multer");
const requireAdmin = require("../middlewares/requireAdmin");

const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const router = express.Router();

/* ===== Cloudinary 設定 ===== */
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/* ===== multer storage（Cloudinary） ===== */
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "portfolio",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("画像ファイルのみアップロードできます"));
    }
    cb(null, true);
  },
});

/* ===== 編集ページ ===== */
router.get("/", requireAdmin, (req, res) => {
  res.render("edit", { work: null, action: "/work" });
});

module.exports = { router, upload };
