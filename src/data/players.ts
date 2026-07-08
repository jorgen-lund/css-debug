import type { Player } from "../types";

// Troppen. Bildene ligger under /images og serveres av server.js (via Vite-proxy).
// Merk: Antonio Nusa mangler bevisst alt-tekst (feil 15).
export const players: Player[] = [
  {
    name: "Erling Braut Haaland",
    role: "Spiss",
    photo: "/images/haaland_scoring.jpeg",
    alt: "Erling Braut Haaland scorer",
  },
  {
    name: "Sander Berge",
    role: "Midtbane",
    photo: "/images/berge-nyland-ryserson-nusa-aursnes.webp",
    alt: "Midtbanespillere på landslaget",
  },
  {
    name: "Martin Ødegaard",
    role: "Kaptein",
    photo: "/images/norge_sortDrakt.webp",
    alt: "Spiller i sort bortedrakt",
  },
  {
    name: "Antonio Nusa",
    role: "Kant",
    photo: "/images/norge_ro.jpeg",
    // alt utelatt med vilje – feil 15 (a11y)
  },
];
