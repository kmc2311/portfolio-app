var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
  res.render("index", { isHome: true, active: "" });
});

module.exports = router;
