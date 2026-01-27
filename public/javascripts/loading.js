document.addEventListener("DOMContentLoaded", () => {
  const overlay   = document.getElementById("loadingOverlay");
  const percentEl = document.getElementById("batteryPercentValue");
  const textEl    = document.querySelector(".loadingText");
  const fillEl    = document.querySelector(".battery-fill");

  if (!overlay) return;

  const KEY = "hasVisited";
  const hasVisited = sessionStorage.getItem(KEY);

  // ★ 2回目以降は「何もしない」ではなく「確実に閉じる」
  if (hasVisited) {
    overlay.classList.remove("is-active");
    document.documentElement.classList.remove("first-visit");
    document.documentElement.classList.add("has-visited");
    return;
  }

  // 初回アニメに必要な要素がなければ、詰まらないように閉じる
  if (!percentEl || !textEl) {
    overlay.classList.remove("is-active");
    sessionStorage.setItem(KEY, "true");
    return;
  }

  const CHARGE_TIME = 3000; // 充電時間（ms）
  const READY_TIME  = 1500; // READY点滅時間（ms）

  /* =========================
     Battery animation reset
     （初期値50%問題の対策）
  ========================= */
  if (fillEl) {
    fillEl.style.animation = "none";
    fillEl.style.width = "0%";
    fillEl.offsetHeight; // reflow（重要）
    fillEl.style.animation = "";
  }

  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / CHARGE_TIME, 1);
    const percent = Math.floor(progress * 100);

    percentEl.textContent = percent;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      percentEl.textContent = 100;
      percentEl.style.color = "var(--accent)";

      textEl.textContent = "READY";
      textEl.classList.add("ready-blink");

      setTimeout(() => {
        textEl.classList.remove("ready-blink");

        overlay.classList.remove("is-active");

        document.documentElement.classList.remove("first-visit");
        document.documentElement.classList.add("has-visited");
        sessionStorage.setItem(KEY, "true");
      }, READY_TIME);
    }
  }

  requestAnimationFrame(update);
});
