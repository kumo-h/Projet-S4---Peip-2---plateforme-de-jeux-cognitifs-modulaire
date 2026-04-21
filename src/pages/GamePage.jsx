import MemoryGame from '../games/Memory/MemoryGame.jsx';
import SimonGame from '../games/Simon/SimonGame.jsx';

export default function GamePage({ activeGameId, onNavigate }) {
  if (activeGameId === 'memory') {
    return <MemoryGame onBackToCatalogue={() => onNavigate('catalogue')} />;
  }

  if (activeGameId === 'simon') {
    return <SimonGame onBackToCatalogue={() => onNavigate('catalogue')} />;
  }

  return (
    <main className="section">
      <section className="catalogue-intro">
        <p className="eyebrow">Module en construction</p>
        <h1>Ce jeu n’est pas encore branché</h1>
        <p>
          La structure modulaire est prête, mais seul Memory est jouable pour le moment.
        </p>
        <button type="button" className="back-button" onClick={() => onNavigate('catalogue')}>
          Retour au catalogue
        </button>
      </section>
    </main>
  );
}
