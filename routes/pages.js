// routes/pages.js（DB読み込み版）
const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

/* =========================
   WORK: /work
========================= */
router.get("/work", async (req, res) => {
  const current = req.query.tag || "";

  // DBから取得（新しい順）
  const works = await prisma.work.findMany({
    orderBy: { createdAt: "desc" },
  });

  // タグ一覧（tag は単一文字列）
  const tags = [...new Set(works.map((w) => w.tag).filter(Boolean))];

  // 絞り込み
  const filteredWorks = current
    ? works.filter((w) => w.tag === current)
    : works;

  // タグ件数
  const tagCounts = {};
  tags.forEach((t) => {
    tagCounts[t] = works.filter((w) => w.tag === t).length;
  });

  const totalCount = works.length;
  const currentCount = filteredWorks.length;

  res.render("work", {
    isHome: false,
    active: "work",
    current,
    tags,
    works, // work.ejs が参照する前提
    filteredWorks,
    tagCounts,
    totalCount,
    currentCount,
  });
});

/* =========================
   PROFILE / CONTACT
========================= */
router.get("/profile", (req, res) =>
  res.render("profile", { isHome: false, active: "profile" })
);

router.get("/contact", (req, res) =>
  res.render("contact", { isHome: false, active: "contact" })
);

module.exports = router;
