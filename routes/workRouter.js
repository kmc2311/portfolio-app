const express = require("express");
const requireAdmin = require("../middlewares/requireAdmin");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

/* =====================
   保存先（JSON）
===================== */
const DATA_DIR = path.join(__dirname, "../data");
const DATA_PATH = path.join(DATA_DIR, "works.json");

/* =====================
   utility
===================== */
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, "[]", "utf-8");
  }
}

function readWorks() {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
}

function writeWorks(works) {
  ensureDataFile();
  fs.writeFileSync(DATA_PATH, JSON.stringify(works, null, 2), "utf-8");
}

/* =====================
   multer 設定
===================== */
const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "../public/uploads")),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("画像ファイルのみアップロードできます"));
    }
    cb(null, true);
  },
});

/* =====================
   POST /work
   ※ multer → requireAdmin の順
===================== */
router.post(
  "/",
  upload.single("image"),
  requireAdmin,
  (req, res) => {
    try {
      // 新旧フォーム吸収
      const title = req.body.title || "";
      const subtitle = req.body.subtitle || "";
      const description = req.body.description || req.body.desc || "";
      const linkUrl = req.body.linkUrl || req.body.url || "";
      const date = req.body.date || "";
      const tools = req.body.tools || "";
      const tag = req.body.tag || "";

      const thumbnailPath = req.file
        ? `/uploads/${req.file.filename}`
        : null;

      const works = readWorks();

      works.unshift({
        id: Date.now(),
        title,
        subtitle,
        description,
        linkUrl,
        date,
        tools,
        tag,
        thumbnailPath,
        createdAt: new Date().toISOString(),
      });

      writeWorks(works);

      console.log("✅ work saved. count =", works.length);
      return res.redirect("/work");
    } catch (err) {
      console.error("❌ work save error:", err);
      return res.status(500).render("error", {
        message: "作品の保存に失敗しました",
        error: { status: 500, stack: "" },
      });
    }
  }
);

module.exports = router;
