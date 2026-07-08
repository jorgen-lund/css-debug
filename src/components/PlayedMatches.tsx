import { playedMatches } from "../data/matches";

export function PlayedMatches() {
  return (
    <section id="spilte-kamper" className="squad section">
      <h2 className="section__title">Spilte kamper · Gruppe I</h2>
      <div className="player-grid">
        {playedMatches.map((match) => (
          <article className="player-card result-card" key={match.stage}>
            <p className="result-card__stage">{match.stage}</p>
            <p className="result-card__score">{match.score}</p>
            <p className="result-card__scorers">{match.scorers}</p>
            <p className="result-card__meta">{match.meta}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
