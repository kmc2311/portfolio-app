// routes/workRouter.js（Vercel対応：DB保存版 / works.json廃止）
const express = require("express");
const requireAdmin = require("../middlewares/requireAdmin");
const prisma = require("../lib/prisma");

// Cloudinary upload（editRouter が { router, upload } を export している前提）
const { upload } = require("./editRouter");

const router = express.Router();

/* =====================
   POST /work（Cloudinary → Prisma保存）
===================== */
router.post(
  "/",
  requireAdmin,
  upload.single("image"),
  async (req, res) => {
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

      // Cloudinary のURL（multer-storage-cloudinary は req.file.path にURLが入る）
      const thumbnailUrl = req.file ? req.file.path : "";

      await prisma.work.create({
        data: {
          title,
          subtitle,
          description,
          linkUrl,
          date,
          tools,
          tag,
          thumbnailUrl,
        },
      });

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
