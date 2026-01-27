const express = require("express");
const requireAdmin = require("../middlewares/requireAdmin");
const fs = require("fs");
const path = require("path");

const { upload } = require("./editRouter"); // ★ Cloudinary upload を使う

const router = express.Router();

/* =====================
   JSON utility
===================== */
const DATA_DIR = path.join(__dirname, "../data");
const DATA_PATH = path.join(DATA_DIR, "works.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) fs.writeFileSync(DATA_PATH, "[]", "utf-8");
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
   POST /work（Cloudinary）
===================== */
router.post(
  "/",
  requireAdmin,
  upload.single("image"), // ★ Cloudinary
  (req, res) => {
    try {
      const {
        title = "",
        subtitle = "",
        description = "",
        linkUrl = "",
        date = "",
        tools = "",
        tag = "",
      } = req.body;

      // ★ Cloudinary の URL
      const thumbnailPath = req.file ? req.file.path : null;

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
        thumbnailPath, // ← URLが入る
        createdAt: new Date().toISOString(),
      });

      writeWorks(works);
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
