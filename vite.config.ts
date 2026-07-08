import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Frontenden kjøres av Vite, mens server.js (uendret) fortsatt leverer
// API-et og bildene – slik at Network-/cache-feilene (9, 10, 11) og det
// store hero-bildet (12) oppfører seg akkurat som i den originale siden.
//
// Vi proxier derfor /api og /images videre til server.js på port 3000.
// Viktig: bildene refereres med absolutte stier (/images/...) i HTML og CSS,
// slik at Vite IKKE bundler dem, men lar dem gå gjennom proxyen til server.js
// (som setter Cache-Control: no-store – feil 11).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/images": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
