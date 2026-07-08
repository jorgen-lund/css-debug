import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Moment } from "./components/Moment";
import { Squad } from "./components/Squad";
import { PlayedMatches } from "./components/PlayedMatches";
import { NextMatch } from "./components/NextMatch";
import { StatsBanner } from "./components/StatsBanner";
import { ScorersTable } from "./components/ScorersTable";
import { Footer } from "./components/Footer";

type Theme = "light" | "dark";

export function App() {
  // Tema-bytter: veksler data-theme på <html> mellom "light" og "dark".
  const [theme, setTheme] = useState<Theme>(
    () =>
      (document.documentElement.getAttribute("data-theme") as Theme) ?? "light",
  );

  function toggleTheme() {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Moment />
        <Squad />
        <PlayedMatches />
        <NextMatch />
        <StatsBanner />
        <ScorersTable />
      </main>
      <Footer />
    </>
  );
}
