import { useEffect, useState } from "react";
import type { Scorer } from "../types";

export function ScorersTable() {
  const [scorere, setScorere] = useState<Scorer[]>([]);

  // Feil 9: henter fra /api/scores, men endepunktet heter /api/scorers.
  // 404-svaret er et JSON-OBJEKT ({error: ...}), ikke en liste, så .map()
  // kaster «TypeError: data.map is not a function» i Console. Ingen res.ok-
  // sjekk. Feilen kastes inne i effekten -> resten av siden fungerer, men
  // tabellen forblir tom. (Network-fanen forteller HVORFOR: rød 404-rad.)
  useEffect(() => {
    async function lastMaalscorere() {
      const res = await fetch("/api/scores");
      const data = await res.json();
      const rows = data.map((s: Scorer) => ({
        navn: s.navn,
        kamper: s.kamper,
        maal: s.maal,
      }));
      setScorere(rows);
    }
    lastMaalscorere();
  }, []);

  return (
    <section id="statistikk" className="section">
      <h2 className="section__title">Norske målscorere i VM 2026</h2>
      <table className="stats-table">
        <thead>
          <tr>
            <th>Spiller</th>
            <th>Kamper</th>
            <th>Mål</th>
          </tr>
        </thead>
        <tbody>
          {scorere.map((s) => (
            <tr key={s.navn}>
              <td>{s.navn}</td>
              <td>{s.kamper}</td>
              <td>{s.maal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
