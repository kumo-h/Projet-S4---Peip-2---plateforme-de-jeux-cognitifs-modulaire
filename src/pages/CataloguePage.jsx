import { useEffect, useMemo, useState } from 'react';
import GameDetails from '../components/GameDetails.jsx';
import GameList from '../components/GameList.jsx';
import AddGameForm from '../components/AddGameForm.jsx';
import { initialGames } from '../data/gamesData.js';
import { loadGames, saveGames } from '../core/storage.js';

export default function CataloguePage({ onNavigate, onPlayGame }) {
  const [games, setGames] = useState(() => loadGames(initialGames));
  const [selectedGameId, setSelectedGameId] = useState(() => {
    const storedGames = loadGames(initialGames);
    return storedGames[0]?.id ?? null;
  });

  const selectedGame = useMemo(() => {
    return games.find((game) => game.id === selectedGameId) ?? null;
  }, [games, selectedGameId]);

  useEffect(() => {
    saveGames(games);
  }, [games]);

  function handleSelectGame(gameId) {
    setSelectedGameId(gameId);
  }

  function handleAddGame(gameData) {
    const newGame = {
      id: Date.now(),
      slug: gameData.title
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
      ...gameData,
      status: 'Bientôt disponible'
    };

    setGames((currentGames) => [...currentGames, newGame]);
    setSelectedGameId(newGame.id);
  }

  return (
    <main className="catalogue-page section">
      <section className="catalogue-intro">
        <p className="eyebrow">Catalogue modulaire</p>
        <h1>Choisir, comprendre et préparer les futurs jeux</h1>
        <p>
          Cette page reprend la logique de votre maquette : à gauche, le jeu sélectionné ; à droite,
          la grille du catalogue. La structure est prête pour accueillir Memory puis d’autres mini-jeux.
        </p>
      </section>

      <section className="catalogue-layout">
        <GameDetails
          selectedGame={selectedGame}
          onNavigateHome={() => onNavigate('home')}
          onPlayGame={onPlayGame}
        />
        <GameList
          games={games}
          selectedGameId={selectedGameId}
          onSelect={handleSelectGame}
        />
      </section>

      <AddGameForm onAddGame={handleAddGame} />
    </main>
  );
}
