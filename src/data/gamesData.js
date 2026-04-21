export const initialGames = [
  {
    id: 1,
    slug: 'memory',
    title: 'Memory',
    shortDescription: 'Retrouver toutes les paires de cartes identiques.',
    fullDescription:
      'Jeu de mémoire visuelle dans lequel le joueur retourne deux cartes à la fois. Si les cartes sont identiques, la paire reste visible ; sinon, elles se retournent après un court délai. La difficulté augmente avec le nombre de paires, des symboles plus proches visuellement et un temps d’erreur plus court.',
    category: 'Mémoire',
    difficulty: 'Progressive',
    status: 'Disponible',
    players: '1 joueur'
  },
  {
    id: 2,
    slug: 'simon',
    title: 'Simon',
    shortDescription: 'Mémoriser et reproduire une suite de couleurs ou de sons.',
    fullDescription:
      'Jeu de répétition progressive dans lequel le joueur doit mémoriser une séquence qui devient de plus en plus longue au fil de la partie.',
    category: 'Attention',
    difficulty: 'Progressive',
    status: 'Disponible',
    players: '1 joueur'
  },
  {
    id: 3,
    slug: 'ordre-des-tuiles',
    title: 'Ordre des tuiles',
    shortDescription: 'Replacer des tuiles dans le bon ordre logique.',
    fullDescription:
      'Jeu de réflexion demandant au joueur de remettre une série de tuiles dans l’ordre attendu, en faisant appel à la logique et à l’observation.',
    category: 'Logique',
    difficulty: 'Moyenne',
    status: 'Bientôt disponible',
    players: '1 joueur'
  },
  {
    id: 4,
    slug: 'suites-lettres-chiffres',
    title: 'Suites lettres / chiffres',
    shortDescription: 'Retenir puis restituer une suite de symboles.',
    fullDescription:
      'Jeu de mémorisation courte durée centré sur des suites de lettres ou de chiffres de longueur croissante.',
    category: 'Mémoire de travail',
    difficulty: 'Progressive',
    status: 'Bientôt disponible',
    players: '1 joueur'
  },
  {
    id: 5,
    slug: 'calcul-mental',
    title: 'Calcul mental',
    shortDescription: 'Résoudre rapidement de petits calculs.',
    fullDescription:
      'Jeu rapide orienté vitesse de traitement et concentration, avec des opérations simples puis plus complexes.',
    category: 'Rapidité',
    difficulty: 'Variable',
    status: 'Bientôt disponible',
    players: '1 joueur'
  }
];
