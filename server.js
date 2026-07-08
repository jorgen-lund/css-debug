// ============================================================
// server.js
// Enkel statisk server + API for Landslaget-siden.
// Ingen avhengigheter – start med:  node server.js
// Åpne deretter http://localhost:3000
// ============================================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const BILDE_TYPER = [".jpg", ".jpeg", ".webp", ".png", ".svg", ".ico"];

// ---------- Data ----------

const maalscorere = [
  { navn: "Erling Braut Haaland", kamper: 5, maal: 6 },
  { navn: "Martin Ødegaard", kamper: 5, maal: 1 },
  { navn: "Marcus Holmgren Pedersen", kamper: 5, maal: 1 },
  { navn: "Antonio Nusa", kamper: 5, maal: 1 },
  { navn: "Leo Østigård", kamper: 5, maal: 1 },
  { navn: "Alexander Sørloth", kamper: 4, maal: 1 },
];

const nesteKamp = {
  turnering: "VM 2026 · Kvartfinale",
  hjemme: "Norge",
  borte: "Spania",
  dato: "10. juli 2026 · Hard Rock Stadium, Miami",
};

// ---------- Hjelpere ----------

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-cache",
  });
  res.end(body);
}

// ---------- Server ----------

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    new URL(req.url, `http://${req.headers.host}`).pathname
  );

  // ----- API -----
  if (pathname === "/api/scorers") {
    return sendJson(res, 200, maalscorere);
  }

  if (pathname === "/api/next-match") {
    // TODO: oppslaget mot billettsystemet er tregt for tiden,
    // burde nok caches på et tidspunkt.
    return setTimeout(() => sendJson(res, 200, nesteKamp), 2500);
  }

  if (pathname.startsWith("/api/")) {
    return sendJson(res, 404, { error: "Ukjent endepunkt: " + pathname });
  }

  // ----- Statiske filer -----
  const filePath = path.normalize(
    path.join(ROOT, pathname === "/" ? "index.html" : pathname)
  );

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404 – fant ikke " + pathname);
    }

    const ext = path.extname(filePath).toLowerCase();
    const headers = { "Content-Type": MIME[ext] || "application/octet-stream" };

    if (BILDE_TYPER.includes(ext)) {
      // Midlertidig: slår av caching av bilder så vi slipper
      // cache-trøbbel når bildene byttes ut under utvikling.
      headers["Cache-Control"] = "no-store";
    } else {
      headers["Cache-Control"] = "no-cache";
    }

    res.writeHead(200, headers);
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Landslaget kjører på http://localhost:${PORT}`);
});
