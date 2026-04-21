const STORAGE_KEY = 'cogni-games-catalogue-v3';

function normalizeGames(games) {
  if (!Array.isArray(games)) {
    return [];
  }

  return games.map((game) => ({
    ...game,
    slug: game.slug ?? game.title.toLowerCase().replaceAll(' ', '-'),
    status: ['memory', 'simon'].includes(game.slug) || ['Memory', 'Simon'].includes(game.title) ? 'Disponible' : game.status ?? 'Bientôt disponible'
  }));
}

export function loadGames(defaultGames) {
  const savedGames = localStorage.getItem(STORAGE_KEY);

  if (!savedGames) {
    return normalizeGames(defaultGames);
  }

  try {
    const parsedGames = JSON.parse(savedGames);

    if (Array.isArray(parsedGames) && parsedGames.length > 0) {
      return normalizeGames(parsedGames);
    }

    return normalizeGames(defaultGames);
  } catch (error) {
    console.error('Erreur de lecture du localStorage :', error);
    return normalizeGames(defaultGames);
  }
}

export function saveGames(games) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeGames(games)));
}
