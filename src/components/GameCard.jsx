export default function GameCard({ game, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={isSelected ? 'game-card selected' : 'game-card'}
      onClick={() => onSelect(game.id)}
    >
      <div className="game-card-badge" />
      <div className="game-card-top">
        <span className="game-category">{game.category}</span>
        <span className="game-status">{game.status}</span>
      </div>
      <h3>{game.title}</h3>
      <p>{game.shortDescription}</p>
    </button>
  );
}
