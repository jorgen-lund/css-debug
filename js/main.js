// Tema-bytter: veksler data-theme på <html> mellom "light" og "dark".
const toggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

toggle.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  root.setAttribute("data-theme", next);
  toggle.textContent = next === "dark" ? "☀️ Lyst tema" : "🌙 Mørkt tema";
});

// Målscorere: hentes fra API-et og rendres i statistikk-tabellen.
async function lastMaalscorere() {
  const res = await fetch("/api/scores");
  const scorere = await res.json();

  const tbody = document.querySelector(".stats-table tbody");
  tbody.innerHTML = scorere
    .map(
      (s) => `<tr><td>${s.navn}</td><td>${s.kamper}</td><td>${s.maal}</td></tr>`
    )
    .join("");
}

// Neste kamp: hentes fra API-et og fylles inn i kampkortet.
async function lastNesteKamp() {
  const res = await fetch("/api/next-match");
  const kamp = await res.json();

  document.querySelector(".match-card__competition").textContent =
    kamp.turnering;
  document.querySelector(".match-card__teams").innerHTML =
    `${kamp.hjemme} <span>vs</span> ${kamp.borte}`;
  document.querySelector(".match-card__date").textContent = kamp.dato;
}

lastMaalscorere();
lastNesteKamp();
