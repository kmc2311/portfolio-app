// swup init（MPAを疑似SPA化して遷移演出を可能にする）
const swup = new Swup();

/**
 * トップページかどうかを判定して body クラスを更新
 */
function updateHomeClass() {
  const isHome = !!document.querySelector(".hero");
  document.body.classList.toggle("is-home", isHome);
}

/**
 * 画像 → ロゴ → テキスト の順で is-in を付与
 */
function runEnterAnimation() {
  // リセット
  document
    .querySelectorAll(".reveal, .reveal-img, .reveal-logo, .reveal-text")
    .forEach((el) => el.classList.remove("is-in"));

  const imgs = Array.from(document.querySelectorAll(".reveal-img"));
  const logos = Array.from(document.querySelectorAll(".reveal-logo"));
  const texts = Array.from(document.querySelectorAll(".reveal-text"));

  const T1 = 0;
  const T2 = 260;
  const T3 = 520;
  const STAGGER = 80;

  const inWithStagger = (arr, baseDelay) => {
    arr.forEach((el, i) => {
      setTimeout(() => el.classList.add("is-in"), baseDelay + i * STAGGER);
    });
  };

  inWithStagger(imgs, T1);
  inWithStagger(logos, T2);
  inWithStagger(texts, T3);
}

/* 初回 */
document.addEventListener("DOMContentLoaded", () => {
  updateHomeClass();
  runEnterAnimation();
  if (window.appInit) window.appInit();
});

/* ✅ swup v4：ページ表示完了後 */
swup.hooks.on("page:view", () => {
  updateHomeClass();
  runEnterAnimation(); // ← WORKSのスライドイン復活
  if (window.appInit) window.appInit();
});
