import type { Player } from "../types";

export function PlayerCard({ player }: { player: Player }) {
  return (
    <article className="player-card">
      {/* alt kan mangle med vilje for enkelte spillere (feil 15) */}
      <img className="player-card__photo" src={player.photo} alt={player.alt} />
      <h3 className="player-card__name">{player.name}</h3>
      <p className="player-card__role">{player.role}</p>
    </article>
  );
}
