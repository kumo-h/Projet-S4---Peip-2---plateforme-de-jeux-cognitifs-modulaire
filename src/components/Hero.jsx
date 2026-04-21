function Hero({ onNavigate }) {
  return (
    <section className="hero section">
      <div className="hero-text">
        <p className="eyebrow">Version web · React + Vite</p>
        <h1>Une base simple, modulaire et claire pour lancer notre projet</h1>
        <p>
          Cette première interface présente le projet, ses objectifs, son périmètre et ses choix
          techniques. Elle sert de point de départ avant l’ajout du catalogue de jeux et du premier
          mini-jeu Memory.
        </p>
        <div className="hero-actions">
          <button type="button">Découvrir le projet</button>
          <button type="button" className="secondary-button" onClick={() => onNavigate('catalogue')}>
            Ouvrir le catalogue
          </button>
        </div>
      </div>

      <div className="hero-panel">
        <h2>V1 attendue</h2>
        <ul>
          <li>Page de présentation</li>
          <li>Catalogue de jeux</li>
          <li>Memory fonctionnel</li>
          <li>Difficulté progressive</li>
          <li>Architecture modulaire</li>
        </ul>
      </div>
    </section>
  );
}

export default Hero;
