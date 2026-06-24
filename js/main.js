// Tema-bytter: veksler data-theme på <html> mellom "light" og "dark".
const toggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

toggle.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  root.setAttribute("data-theme", next);
  toggle.textContent = next === "dark" ? "☀️ Lyst tema" : "🌙 Mørkt tema";
});
