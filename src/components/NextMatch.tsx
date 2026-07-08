import { useEffect, useState } from "react";
import type { NextMatch as NextMatchData } from "../types";

export function NextMatch() {
  const [kamp, setKamp] = useState<NextMatchData | null>(null);

  // Feil 10: /api/next-match har 2,5 s kunstig forsinkelse i server.js, og
  // det finnes bevisst INGEN loading-state – kortet står tomt til svaret kommer.
  useEffect(() => {
    async function lastNesteKamp() {
      const res = await fetch("/api/next-match");
      const data: NextMatchData = await res.json();
      setKamp(data);
    }
    lastNesteKamp();
  }, []);

  return (
    <section id="neste-kamp" className="next-match section">
      <h2 className="section__title">Neste kamp</h2>
      <article className="match-card">
        {/* Feil 8: .team-badge har bredde men ingen høyde -> bildet blir 0 px høyt */}
        <div className="team-badge">
          <img src="/images/norge_jubel.jpeg" alt="Norge jubler" />
        </div>
        <div className="match-card__info">
          <p className="match-card__competition">{kamp?.turnering}</p>
          <p className="match-card__teams">
            {kamp && (
              <>
                {kamp.hjemme} <span>vs</span> {kamp.borte}
              </>
            )}
          </p>
          <p className="match-card__date">{kamp?.dato}</p>
        </div>
      </article>
    </section>
  );
}
