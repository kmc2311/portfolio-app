var express = require("express");
var router = express.Router();

const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "../data/works.json");

function readWorks() {
  try {
    return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  } catch (e) {
    return [];
  }
}

router.get("/", function (req, res) {
  const works = readWorks();

  // サムネがある作品だけをスライド対象にする（最大12件）
  const slides = works.filter((w) => w.thumbnailPath).slice(0, 12);

  res.render("index", {
    isHome: true,
    active: "",
    slides, // ← index.ejsで使う
  });
});

module.exports = router;
