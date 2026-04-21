export default function GameDetails({ selectedGame, onNavigateHome, onPlayGame }) {
  if (!selectedGame) {
    return (
      <section className="catalogue-panel selected-panel">
        <h2>Jeu sélectionné</h2>
        <p>Aucun jeu sélectionné pour le moment.</p>
      </section>
    );
  }

  const isPlayable = ['memory', 'simon'].includes(selectedGame.slug) && selectedGame.status === 'Disponible';

  return (
    <section className="catalogue-panel selected-panel">
      <p className="catalogue-label">Jeu sélectionné</p>
      <div className="catalogue-title-box">{selectedGame.title}</div>

      <div className="catalogue-description-box">
        <h2>Description du jeu / Règles</h2>
        <p>{selectedGame.fullDescription}</p>

        <div className="catalogue-meta-grid">
          <div>
            <span className="meta-label">Catégorie</span>
            <span className="meta-value">{selectedGame.category}</span>
          </div>
          <div>
            <span className="meta-label">Difficulté</span>
            <span className="meta-value">{selectedGame.difficulty}</span>
          </div>
          <div>
            <span className="meta-label">Joueurs</span>
            <span className="meta-value">{selectedGame.players}</span>
          </div>
          <div>
            <span className="meta-label">État</span>
            <span className="meta-value status-pill">{selectedGame.status}</span>
          </div>
        </div>
      </div>

      <button
        className="catalogue-play-button"
        type="button"
        disabled={!isPlayable}
        onClick={() => onPlayGame(selectedGame.slug)}
      >
        Jouer
      </button>
      <p className="catalogue-helper-text">
        {isPlayable
          ? 'Ce jeu est prêt. Les autres modules pourront être ajoutés ensuite sans casser la structure.'
          : 'Ce jeu n’est pas encore jouable. La fiche est déjà prête dans le catalogue.'}
      </p>
      <button className="back-button" type="button" onClick={onNavigateHome}>
        Retour à l’accueil
      </button>
    </section>
  );
}
