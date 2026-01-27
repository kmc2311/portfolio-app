require("dotenv").config();

const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");

const indexRouter = require("./routes/index");      // turn1file2 相当
const pagesRouter = require("./routes/pages");      // turn1file3 相当
const adminRouter = require("./routes/adminRouter");// turn1file0 相当
const { router: editRouter } = require("./routes/editRouter");
  // turn1file1 相当
const workRouter = require("./routes/workRouter");  // turn1file4 相当
const contactRouter = require("./routes/contactRouter");

const app = express();

/* ========= View Engine ========= */
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(expressLayouts);
app.set("layout", "layout");

/* ========= Middlewares ========= */
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "portfolio-secret-change-me",
    resave: false,
    saveUninitialized: false,
  })
);

/* ========= Static ========= */
app.use(express.static(path.join(__dirname, "public")));

/* ========= Routes ========= */
app.use("/", indexRouter);
app.use("/", pagesRouter);       // /work /profile /contact /edit (※/editは後でeditRouterで上書き推奨)
app.use("/admin", adminRouter);  // /admin/login
app.use("/edit", editRouter);    // GET /edit （ログイン必須）  :contentReference[oaicite:1]{index=1}
app.use("/work", workRouter);    // POST /work（ログイン必須＋画像アップロード） :contentReference[oaicite:2]{index=2}
app.use("/contact", contactRouter);

/* ========= 404 ========= */
app.use((req, res) => {
  res.status(404);
  res.render("error", {
    message: "ページが見つかりませんでした（404）",
    error: { status: 404, stack: "" },
  });
});

/* ========= Server Start (bin/www が無いのでここで listen) ========= */
const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

module.exports = app;
