import { players } from "../data/players";
import { PlayerCard } from "./PlayerCard";

export function Squad() {
  return (
    <section id="spillere" className="squad section">
      <h2 className="section__title">Troppen</h2>
      <div className="player-grid">
        {players.map((player) => (
          <PlayerCard key={player.name} player={player} />
        ))}
      </div>
    </section>
  );
}
