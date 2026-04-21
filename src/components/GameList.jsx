import GameCard from './GameCard.jsx';

export default function GameList({ games, selectedGameId, onSelect }) {
  return (
    <section className="catalogue-panel list-panel">
      <p className="catalogue-label">Catalogue de jeux</p>
      <div className="catalogue-title-box small-title-box">Filtres de jeux</div>

      <div className="games-grid">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            isSelected={selectedGameId === game.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
