const symbolFamilies = [
  [
    { symbol: '☀', label: 'soleil' },
    { symbol: '☂', label: 'parapluie' },
    { symbol: '★', label: 'étoile' },
    { symbol: '♞', label: 'cavalier' },
    { symbol: '♫', label: 'note' },
    { symbol: '⚑', label: 'drapeau' },
    { symbol: '☕', label: 'tasse' },
    { symbol: '✿', label: 'fleur' },
    { symbol: '♣', label: 'trèfle' },
    { symbol: '☘', label: 'feuille' },
    { symbol: '☯', label: 'yin yang' },
    { symbol: '☾', label: 'croissant' },
    { symbol: '⚙', label: 'roue dentée' },
    { symbol: '✈', label: 'avion' },
    { symbol: '✪', label: 'étoile cerclée' },
    { symbol: '☁', label: 'nuage' },
    { symbol: '⚓', label: 'ancre' },
    { symbol: '✦', label: 'étoile pleine' },
    { symbol: '☂', label: 'parapluie incliné' },
    { symbol: '☃', label: 'bonhomme de neige' },
    { symbol: '♠', label: 'pique' },
    { symbol: '♥', label: 'coeur' },
    { symbol: '♦', label: 'carreau' },
    { symbol: '☮', label: 'paix' },
    { symbol: '☢', label: 'radioactivité' },
    { symbol: '☣', label: 'biohazard' },
    { symbol: '⚡', label: 'éclair' },
    { symbol: '⚖', label: 'balance' },
    { symbol: '⚘', label: 'fleur stylisée' },
    { symbol: '✶', label: 'étoile rayonnante' }
  ],
  [
    { symbol: '○', label: 'cercle fin' },
    { symbol: '◯', label: 'grand cercle' },
    { symbol: '□', label: 'carré' },
    { symbol: '▢', label: 'carré fin' },
    { symbol: '△', label: 'triangle vide' },
    { symbol: '▽', label: 'triangle inversé' },
    { symbol: '◇', label: 'losange vide' },
    { symbol: '◊', label: 'losange fin' },
    { symbol: '☆', label: 'étoile vide' },
    { symbol: '✧', label: 'étoile fine' },
    { symbol: '⬡', label: 'hexagone' },
    { symbol: '⬢', label: 'hexagone plein' },
    { symbol: '◻', label: 'carré clair' },
    { symbol: '◼', label: 'carré sombre' },
    { symbol: '◌', label: 'cercle pointillé' },
    { symbol: '◍', label: 'cercle concentrique' },
    { symbol: '▵', label: 'triangle léger' },
    { symbol: '▿', label: 'triangle inversé léger' },
    { symbol: '◐', label: 'demi cercle droit' },
    { symbol: '◑', label: 'demi cercle gauche' },
    { symbol: '◒', label: 'demi cercle bas' },
    { symbol: '◓', label: 'demi cercle haut' },
    { symbol: '◔', label: 'cercle quart' },
    { symbol: '◕', label: 'cercle trois quarts' },
    { symbol: '▣', label: 'carré intérieur' },
    { symbol: '▤', label: 'carré rayé horizontal' },
    { symbol: '▥', label: 'carré rayé vertical' },
    { symbol: '◈', label: 'losange plein centre' },
    { symbol: '⬠', label: 'pentagone' },
    { symbol: '⬟', label: 'pentagone plein' }
  ],
  [
    { symbol: 'O', label: 'lettre O majuscule' },
    { symbol: '0', label: 'zéro' },
    { symbol: 'Q', label: 'lettre Q majuscule' },
    { symbol: 'C', label: 'lettre C majuscule' },
    { symbol: 'G', label: 'lettre G majuscule' },
    { symbol: 'D', label: 'lettre D majuscule' },
    { symbol: 'U', label: 'lettre U majuscule' },
    { symbol: 'V', label: 'lettre V majuscule' },
    { symbol: '8', label: 'huit' },
    { symbol: 'B', label: 'lettre B majuscule' },
    { symbol: 'S', label: 'lettre S majuscule' },
    { symbol: '5', label: 'cinq' },
    { symbol: 'I', label: 'lettre I majuscule' },
    { symbol: '1', label: 'un' },
    { symbol: 'Z', label: 'lettre Z majuscule' },
    { symbol: '2', label: 'deux' },
    { symbol: 'P', label: 'lettre P majuscule' },
    { symbol: 'R', label: 'lettre R majuscule' },
    { symbol: 'M', label: 'lettre M majuscule' },
    { symbol: 'N', label: 'lettre N majuscule' },
    { symbol: 'W', label: 'lettre W majuscule' },
    { symbol: 'X', label: 'lettre X majuscule' },
    { symbol: 'Y', label: 'lettre Y majuscule' },
    { symbol: '3', label: 'trois' },
    { symbol: '4', label: 'quatre' },
    { symbol: '6', label: 'six' },
    { symbol: '7', label: 'sept' },
    { symbol: '9', label: 'neuf' },
    { symbol: 'A', label: 'lettre A majuscule' },
    { symbol: 'H', label: 'lettre H majuscule' }
  ],
  [
    { symbol: 'b', label: 'lettre b minuscule' },
    { symbol: 'd', label: 'lettre d minuscule' },
    { symbol: 'p', label: 'lettre p minuscule' },
    { symbol: 'q', label: 'lettre q minuscule' },
    { symbol: '6', label: 'six' },
    { symbol: '9', label: 'neuf' },
    { symbol: 'm', label: 'lettre m minuscule' },
    { symbol: 'n', label: 'lettre n minuscule' },
    { symbol: 'u', label: 'lettre u minuscule' },
    { symbol: 'v', label: 'lettre v minuscule' },
    { symbol: 'h', label: 'lettre h minuscule' },
    { symbol: 'k', label: 'lettre k minuscule' },
    { symbol: 'i', label: 'lettre i minuscule' },
    { symbol: 'l', label: 'lettre l minuscule' },
    { symbol: 'o', label: 'lettre o minuscule' },
    { symbol: 'a', label: 'lettre a minuscule' },
    { symbol: 'c', label: 'lettre c minuscule' },
    { symbol: 'e', label: 'lettre e minuscule' },
    { symbol: 'r', label: 'lettre r minuscule' },
    { symbol: 's', label: 'lettre s minuscule' },
    { symbol: 't', label: 'lettre t minuscule' },
    { symbol: 'x', label: 'lettre x minuscule' },
    { symbol: 'y', label: 'lettre y minuscule' },
    { symbol: 'z', label: 'lettre z minuscule' },
    { symbol: 'g', label: 'lettre g minuscule' },
    { symbol: 'j', label: 'lettre j minuscule' },
    { symbol: 'f', label: 'lettre f minuscule' },
    { symbol: 'w', label: 'lettre w minuscule' },
    { symbol: '0', label: 'zéro' },
    { symbol: '1', label: 'un' }
  ]
];

function shuffleArray(items) {
  const array = [...items];
  for (let index = array.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
  }
  return array;
}

export function getMemorySettings(level) {
  const safeLevel = Math.max(1, level);
  const pairCount = Math.min(4 + ((safeLevel - 1) * safeLevel) / 2, 30);
  const mismatchPreviewMs = Math.max(160, 1200 - (safeLevel - 1) * 105);

  let familyIndex = 0;
  if (safeLevel >= 3) familyIndex = 1;
  if (safeLevel >= 6) familyIndex = 2;
  if (safeLevel >= 9) familyIndex = 3;

  return {
    level: safeLevel,
    pairCount,
    mismatchPreviewMs,
    familyIndex,
    familyName: [
      'symboles très distincts',
      'formes proches',
      'caractères visuellement proches',
      'caractères très proches'
    ][familyIndex]
  };
}

export function createDeck(level) {
  const settings = getMemorySettings(level);
  const family = symbolFamilies[settings.familyIndex].slice(0, settings.pairCount);

  const duplicatedCards = family.flatMap((entry, pairIndex) => [
    {
      id: `${settings.level}-${pairIndex}-a`,
      pairId: `${settings.level}-${pairIndex}`,
      symbol: entry.symbol,
      label: entry.label,
      isFlipped: false,
      isMatched: false
    },
    {
      id: `${settings.level}-${pairIndex}-b`,
      pairId: `${settings.level}-${pairIndex}`,
      symbol: entry.symbol,
      label: entry.label,
      isFlipped: false,
      isMatched: false
    }
  ]);

  return shuffleArray(duplicatedCards);
}

export function getGridColumns(pairCount) {
  if (pairCount <= 5) return 4;
  if (pairCount <= 9) return 5;
  if (pairCount <= 14) return 6;
  if (pairCount <= 20) return 7;
  if (pairCount <= 25) return 8;
  return 10;
}

export function getCardLayout(pairCount) {
  if (pairCount <= 5) {
    return {
      minHeight: 82,
      fontSize: 'clamp(1.45rem, 3vw, 1.95rem)',
      gap: '0.64rem'
    };
  }

  if (pairCount <= 9) {
    return {
      minHeight: 66,
      fontSize: 'clamp(1.15rem, 2.4vw, 1.55rem)',
      gap: '0.46rem'
    };
  }

  if (pairCount <= 14) {
    return {
      minHeight: 54,
      fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
      gap: '0.34rem'
    };
  }

  if (pairCount <= 20) {
    return {
      minHeight: 42,
      fontSize: 'clamp(0.78rem, 1.45vw, 1rem)',
      gap: '0.24rem'
    };
  }

  if (pairCount <= 25) {
    return {
      minHeight: 34,
      fontSize: 'clamp(0.66rem, 1.15vw, 0.88rem)',
      gap: '0.18rem'
    };
  }

  return {
    minHeight: 28,
    fontSize: 'clamp(0.55rem, 0.95vw, 0.72rem)',
    gap: '0.14rem'
  };
}

export function computeScore({ level, turns, pairCount, mismatchCount }) {
  const baseScore = level * 220 + pairCount * 140;
  const turnPenalty = Math.max(0, turns - pairCount) * 20;
  const mismatchPenalty = mismatchCount * 12;
  return Math.max(100, baseScore - turnPenalty - mismatchPenalty);
}
