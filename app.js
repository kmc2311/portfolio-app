// app.js（Vercel対応：editRouterのexport形式＆listenガード版）

// ✅ Vercel本番では .env を読まないので、ローカルだけ dotenv を読む
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");

const indexRouter = require("./routes/index");
const pagesRouter = require("./routes/pages");
const adminRouter = require("./routes/adminRouter");

// ✅ editRouter.js が { router, upload } を export している前提
const { router: editRouter } = require("./routes/editRouter");

const workRouter = require("./routes/workRouter");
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

// ✅ /edit は pagesRouter より先にマウント（同名ルート競合を避ける）
app.use("/edit", editRouter);

app.use("/", pagesRouter); // /work /profile /contact など（GET）
app.use("/admin", adminRouter);
app.use("/work", workRouter); // POST /work（画像アップロード）
app.use("/contact", contactRouter);

/* ========= 404 ========= */
app.use((req, res) => {
  res.status(404);
  res.render("error", {
    message: "ページが見つかりませんでした（404）",
    error: { status: 404, stack: "" },
  });
});

/* ========= listen ガード（ローカルだけ起動） ========= */
const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

// ✅ Vercel（api/index.js）から require して使えるように export
module.exports = app;
