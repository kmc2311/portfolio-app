// app.js
// アプリ全体の設定とルーティングを管理するメインファイル

const createError = require("http-errors");
const express = require("express");
const path = require("path");

const indexRouter = require("./routes/index");
const pagesRouter = require("./routes/pages");

const app = express();
const expressLayouts = require("express-ejs-layouts");

app.use(expressLayouts);
app.set("layout", "layout"); // views/layout.ejs を使う


/* ===== view engine setup ===== */
// EJS をテンプレートエンジンとして使用
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/* ===== middleware ===== */
// フォーム送信されたデータを受け取れるようにする
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// public フォルダ配下を静的ファイルとして使う
// css / js / images はここから配信される
app.use(express.static(path.join(__dirname, "public")));

/* ===== routing ===== */
// トップページ
app.use("/", indexRouter);
app.use("/", pagesRouter);

/* ===== error handling ===== */
// 存在しないURLにアクセスした場合
app.use(function (req, res, next) {
  next(createError(404));
});

// エラーハンドラ
app.use(function (err, req, res, next) {
  res.status(err.status || 500);
  res.render("error", {
    message: err.message,
    error: req.app.get("env") === "development" ? err : {},
  });
});

module.exports = app;

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

