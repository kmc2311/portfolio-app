const express = require("express");
const router = express.Router();

router.get("/work", (req, res) => res.render("work", { isHome: false, active: "work" }));
router.get("/profile", (req, res) => res.render("profile", { isHome: false, active: "profile" }));
router.get("/contact", (req, res) => res.render("contact", { isHome: false, active: "contact" }));
router.get("/edit", (req, res) => res.render("edit", { isHome: false, active: "edit" }));

module.exports = router;
