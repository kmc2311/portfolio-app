// routes/index.js（DB読み込み版）
var express = require("express");
var router = express.Router();
const prisma = require("../lib/prisma");

router.get("/", async function (req, res) {
  const works = await prisma.work.findMany({
    orderBy: { createdAt: "desc" },
  });

  // サムネがある作品だけをスライド対象にする（最大12件）
  const slides = works
    .filter((w) => w.thumbnailUrl && w.thumbnailUrl.length)
    .slice(0, 12)
    .map((w) => ({
      ...w,
      // 既存テンプレが thumbnailPath を期待してる場合の互換
      thumbnailPath: w.thumbnailUrl,
    }));

  res.render("index", {
    isHome: true,
    active: "",
    slides,
  });
});

module.exports = router;
