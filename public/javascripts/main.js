// public/javascripts/main.js

const body = document.body;
const toggleBtn = document.getElementById("themeToggle");

// 保存済みテーマを反映（なければ light）
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.setAttribute("data-theme", "dark");
  if (toggleBtn) toggleBtn.textContent = "LIGHT";
} else {
  body.removeAttribute("data-theme");
  if (toggleBtn) toggleBtn.textContent = "DARK";
}

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isDark = body.getAttribute("data-theme") === "dark";

    if (isDark) {
      body.removeAttribute("data-theme"); // lightへ
      localStorage.setItem("theme", "light");
      toggleBtn.textContent = "DARK";
    } else {
      body.setAttribute("data-theme", "dark"); // darkへ
      localStorage.setItem("theme", "dark");
      toggleBtn.textContent = "LIGHT";
    }
  });
}
