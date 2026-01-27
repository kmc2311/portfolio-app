// public/javascripts/main.js

/* =========================
   Theme (Dark / Light)
========================= */
function initThemeToggle() {
  const root = document.documentElement;

  const toggleBtns = Array.from(
    document.querySelectorAll('#themeToggle, .theme-toggle, [data-theme-toggle]')
  );

  const savedTheme = (() => {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  })();

  const current =
    root.getAttribute("data-theme") ||
    (savedTheme === "dark" ? "dark" : "light");

  function applyTheme(next) {
    if (next === "dark") {
      root.setAttribute("data-theme", "dark");
      try { localStorage.setItem("theme", "dark"); } catch (e) {}
    } else {
      root.removeAttribute("data-theme");
      try { localStorage.setItem("theme", "light"); } catch (e) {}
    }

    toggleBtns.forEach((btn) => {
      if (!btn) return;
      btn.textContent = (next === "dark") ? "LIGHT" : "DARK";
    });
  }

  applyTheme(current === "dark" ? "dark" : "light");

  toggleBtns.forEach((btn) => {
    if (!btn) return;
    if (btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";

    btn.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  });
}

/* =========================
   Mobile Nav
========================= */
function initMobileNav() {
  const btn = document.getElementById("mNavBtn");
  const nav = document.getElementById("mNav");
  if (!btn || !nav) return;

  if (btn.dataset.bound === "1") return;
  btn.dataset.bound = "1";

  function open() {
    nav.classList.add("is-open");
    nav.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("mnav-open");
  }

  function close() {
    nav.classList.remove("is-open");
    nav.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("mnav-open");
  }

  function toggle() {
    const isOpen = nav.classList.contains("is-open");
    if (isOpen) close();
    else open();
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    toggle();
  });

  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) close();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  const mq = window.matchMedia("(min-width: 431px)");
  const onChange = () => { if (mq.matches) close(); };
  try { mq.addEventListener("change", onChange); } catch { mq.addListener(onChange); }
}

/* =========================
   Home Slideshow (auto)
========================= */
let homeSlideTimer = null;

function initHomeSlideshow() {
  if (homeSlideTimer) {
    clearInterval(homeSlideTimer);
    homeSlideTimer = null;
  }

  const frame = document.getElementById("homeSlideshow");
  if (!frame) return;

  const slides = Array.from(frame.querySelectorAll(".homeSlide"));
  if (slides.length <= 1) return;

  let idx = slides.findIndex((el) => el.classList.contains("is-active"));
  if (idx < 0) idx = 0;

  const show = (next) => {
    slides.forEach((s) => s.classList.remove("is-active"));
    slides[next].classList.add("is-active");
    idx = next;
  };

  homeSlideTimer = setInterval(() => {
    const next = (idx + 1) % slides.length;
    show(next);
  }, 3500);
}

/* =========================
   Works modal (tab window)
========================= */
function safeParseJsonArray(maybeJson) {
  if (!maybeJson) return [];
  try {
    const v = JSON.parse(maybeJson);
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}

function openWorkModal(data) {
  const modal = document.getElementById("workModal");
  if (!modal) return;

  const wmTitle = document.getElementById("wmTitle");
  const wmImg = document.getElementById("wmImg");
  const wmGallery = document.getElementById("wmGallery");
  const wmH = document.getElementById("wmH");
  const wmSub = document.getElementById("wmSub");
  const wmDesc = document.getElementById("wmDesc");
  const wmTag = document.getElementById("wmTag");
  const wmTools = document.getElementById("wmTools");
  const wmDate = document.getElementById("wmDate");
  const wmLink = document.getElementById("wmLink");

  const title = data.title || "WORK";
  const subtitle = data.subtitle || "";
  const desc = data.desc || "";
  const tag = data.tag || "";
  const tools = data.tools || "";
  const date = data.date || "";
  const link = data.link || "";
  const img = data.img || "";

  const images = safeParseJsonArray(data.images);
  const galleryImages = images.filter(Boolean);

  if (wmTitle) wmTitle.textContent = title;
  if (wmH) wmH.textContent = title;
  if (wmSub) wmSub.textContent = subtitle;
  if (wmDesc) wmDesc.textContent = desc;

  if (wmTag) { wmTag.textContent = tag || ""; wmTag.style.display = tag ? "inline-flex" : "none"; }
  if (wmTools) { wmTools.textContent = tools || ""; wmTools.style.display = tools ? "inline-flex" : "none"; }
  if (wmDate) { wmDate.textContent = date || ""; wmDate.style.display = date ? "inline-flex" : "none"; }

  if (wmLink) {
    if (link) { wmLink.href = link; wmLink.style.display = "inline-flex"; }
    else { wmLink.style.display = "none"; }
  }

  function setMainImage(src) {
    if (!wmImg) return;
    if (src) {
      wmImg.src = src;
      wmImg.alt = title;
      wmImg.style.display = "block";
    } else {
      wmImg.src = "";
      wmImg.alt = "";
      wmImg.style.display = "none";
    }
  }

  const first = img || galleryImages[0] || "";
  setMainImage(first);

  if (wmGallery) {
    wmGallery.innerHTML = "";
    if (galleryImages.length >= 2) {
      wmGallery.style.display = "flex";
      galleryImages.forEach((src, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "w2-gthumb";
        b.setAttribute("aria-label", `image ${i + 1}`);

        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        b.appendChild(im);

        if (src === first) b.classList.add("is-active");

        b.addEventListener("click", () => {
          setMainImage(src);
          Array.from(wmGallery.querySelectorAll(".w2-gthumb")).forEach((x) => x.classList.remove("is-active"));
          b.classList.add("is-active");
        });

        wmGallery.appendChild(b);
      });
    } else {
      wmGallery.style.display = "none";
    }
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");

  // ★ ここが今回の追加：モーダル開いてる状態をCSSで判定できるようにする
  document.body.classList.add("modal-open");

  // 背景は固定（スクロール禁止）
  document.body.style.overflow = "hidden";
}

function closeWorkModal() {
  const modal = document.getElementById("workModal");
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  // ★ 追加：モーダル状態解除
  document.body.classList.remove("modal-open");

  document.body.style.overflow = "";
}

/* =========================
   Delegated events (once)
========================= */
function bindDelegatedEventsOnce() {
  if (document.body.dataset.delegatedBound === "1") return;
  document.body.dataset.delegatedBound = "1";

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest(".js-workOpen");
    if (openBtn) {
      openWorkModal({
        title: openBtn.dataset.title,
        subtitle: openBtn.dataset.subtitle,
        desc: openBtn.dataset.desc,
        tag: openBtn.dataset.tag,
        tools: openBtn.dataset.tools,
        date: openBtn.dataset.date,
        link: openBtn.dataset.link,
        img: openBtn.dataset.img,
        images: openBtn.dataset.images,
      });
      return;
    }

    const closeBtn = e.target.closest(".js-workClose");
    if (closeBtn) {
      closeWorkModal();
      return;
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeWorkModal();
  });
}

/* =========================
   Page reveal (slide-in)
========================= */
function runReveal() {
  const targets = document.querySelectorAll(
    ".reveal-text, .reveal-logo, .reveal-img, .reveal-card"
  );

  if (!targets.length) return;

  const reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  targets.forEach((el) => el.classList.remove("is-in"));
  targets.forEach((el, i) => {
    window.setTimeout(() => el.classList.add("is-in"), 60 + i * 70);
  });
}

/* =========================
   Global init (for swup)
========================= */
window.appInit = function appInit() {
  initThemeToggle();
  initMobileNav();
  initHomeSlideshow();
  bindDelegatedEventsOnce();
  runReveal();
};

document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.appInit === "function") window.appInit();
});
