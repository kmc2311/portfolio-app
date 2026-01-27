const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "../data/works.json");

function readWorks() {
  try {
    return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  } catch {
    return [];
  }
}

/* =========================
   TOP: /
========================= */
router.get("/", (req, res) => {
  const works = readWorks();
  const slides = works.filter((w) => w.thumbnailPath).slice(0, 12);

  res.render("index", {
    isHome: true,
    active: "",
    slides,
  });
});

/* =========================
   WORK: /work
   - tag件数表示
========================= */
router.get("/work", (req, res) => {
  const rawWorks = readWorks();

  // tags を必ず配列に正規化（旧: tag 文字列も救済）
  const works = rawWorks.map((w) => {
    let tags = w.tags;

    if (!tags && typeof w.tag === "string") tags = w.tag;

    if (typeof tags === "string") {
      tags = tags
        .split(/[,、\s]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (!Array.isArray(tags)) tags = [];

    const images = Array.isArray(w.images) ? w.images : [];

    return { ...w, tags, images };
  });

  const current = req.query.tag || "";

  // タグ一覧
  const tags = [...new Set(works.flatMap((w) => w.tags))];

  // 絞り込み
  const filteredWorks = current
    ? works.filter((w) => w.tags.includes(current))
    : works;

  // タグ件数
  const tagCounts = {};
  tags.forEach((t) => {
    tagCounts[t] = works.filter((w) => w.tags.includes(t)).length;
  });

  const totalCount = works.length;
  const currentCount = filteredWorks.length;

  res.render("work", {
    isHome: false,
    active: "work",
    current,
    tags,
    works,          // ★ 必ず渡す（今回のエラー対策）
    filteredWorks,
    tagCounts,
    totalCount,
    currentCount,
  });
});

router.get("/profile", (req, res) =>
  res.render("profile", { isHome: false, active: "profile" })
);

router.get("/contact", (req, res) =>
  res.render("contact", { isHome: false, active: "contact" })
);

module.exports = router;
